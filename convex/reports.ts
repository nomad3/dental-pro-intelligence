import { query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getFinancialSummary = query({
  args: { 
    practiceId: v.id("practices"),
    days: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const endDate = Date.now();
    const startDate = endDate - (args.days * 24 * 60 * 60 * 1000);
    const previousStartDate = startDate - (args.days * 24 * 60 * 60 * 1000);

    // Get current period metrics
    const currentMetrics = await ctx.db
      .query("dailyMetrics")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.gte(q.field("_creationTime"), startDate))
      .collect();

    // Get previous period metrics for comparison
    const previousMetrics = await ctx.db
      .query("dailyMetrics")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => 
        q.and(
          q.gte(q.field("_creationTime"), previousStartDate),
          q.lt(q.field("_creationTime"), startDate)
        )
      )
      .collect();

    // Calculate current totals
    const totalProduction = currentMetrics.reduce((sum, m) => sum + m.totalProduction, 0);
    const totalCollections = currentMetrics.reduce((sum, m) => sum + m.totalCollections, 0);

    // Calculate previous totals
    const previousProduction = previousMetrics.reduce((sum, m) => sum + m.totalProduction, 0);
    const previousCollections = previousMetrics.reduce((sum, m) => sum + m.totalCollections, 0);

    // Calculate changes
    const productionChange = previousProduction > 0 
      ? ((totalProduction - previousProduction) / previousProduction) * 100 
      : 0;
    const collectionsChange = previousCollections > 0 
      ? ((totalCollections - previousCollections) / previousCollections) * 100 
      : 0;

    // Get appointments for treatment type breakdown
    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => 
        q.and(
          q.gte(q.field("appointmentDate"), startDate),
          q.eq(q.field("status"), "completed")
        )
      )
      .collect();

    // Group by treatment type
    const treatmentGroups: Record<string, number> = {};
    appointments.forEach(apt => {
      if (apt.production) {
        treatmentGroups[apt.treatmentType] = (treatmentGroups[apt.treatmentType] || 0) + apt.production;
      }
    });

    const productionByTreatment = Object.entries(treatmentGroups)
      .map(([treatmentType, amount]) => ({ treatmentType, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // Get insurance claims for payment source breakdown
    const paidClaims = await ctx.db
      .query("insuranceClaims")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => 
        q.and(
          q.gte(q.field("_creationTime"), startDate),
          q.eq(q.field("status"), "paid")
        )
      )
      .collect();

    const insurancePayments = paidClaims.reduce((sum, claim) => sum + (claim.paidAmount || 0), 0);
    const patientPayments = totalCollections - insurancePayments;

    // Calculate collection rate and outstanding AR
    const collectionRate = totalProduction > 0 ? (totalCollections / totalProduction) * 100 : 0;
    
    // Get pending claims for outstanding AR
    const pendingClaims = await ctx.db
      .query("insuranceClaims")
      .withIndex("by_practice_and_status", (q) => 
        q.eq("practiceId", args.practiceId).eq("status", "pending")
      )
      .collect();

    const outstandingAR = pendingClaims.reduce((sum, claim) => sum + claim.claimedAmount, 0);
    const avgCollectionDays = pendingClaims.length > 0 
      ? pendingClaims.reduce((sum, claim) => sum + claim.agingDays, 0) / pendingClaims.length 
      : 0;

    return {
      totalProduction,
      totalCollections,
      productionChange,
      collectionsChange,
      collectionRate,
      outstandingAR,
      avgCollectionDays,
      productionByTreatment,
      insurancePayments,
      patientPayments,
    };
  },
});

export const getMonthlyTrends = query({
  args: { 
    practiceId: v.id("practices"),
    year: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    const monthlyData = [];

    for (let month = 0; month < 12; month++) {
      const startDate = new Date(args.year, month, 1).getTime();
      const endDate = new Date(args.year, month + 1, 0, 23, 59, 59).getTime();

      const metrics = await ctx.db
        .query("dailyMetrics")
        .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
        .filter((q) => 
          q.and(
            q.gte(q.field("_creationTime"), startDate),
            q.lte(q.field("_creationTime"), endDate)
          )
        )
        .collect();

      const production = metrics.reduce((sum, m) => sum + m.totalProduction, 0);
      const collections = metrics.reduce((sum, m) => sum + m.totalCollections, 0);

      monthlyData.push({
        month: months[month],
        production,
        collections,
      });
    }

    return monthlyData;
  },
});

export const getProductionReport = query({
  args: { 
    practiceId: v.id("practices"),
    startDate: v.number(),
    endDate: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    // Get completed appointments in date range
    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_practice_and_date", (q) => 
        q.eq("practiceId", args.practiceId).gte("appointmentDate", args.startDate)
      )
      .filter((q) => 
        q.and(
          q.lte(q.field("appointmentDate"), args.endDate),
          q.eq(q.field("status"), "completed")
        )
      )
      .collect();

    // Enrich with patient data
    const enrichedAppointments = await Promise.all(
      appointments.map(async (appointment) => {
        const patient = await ctx.db.get(appointment.patientId);
        return {
          ...appointment,
          patient,
        };
      })
    );

    // Calculate totals
    const totalProduction = appointments.reduce((sum, apt) => sum + (apt.production || 0), 0);
    const totalAppointments = appointments.length;
    const avgProductionPerVisit = totalAppointments > 0 ? totalProduction / totalAppointments : 0;

    // Group by provider
    const providerProduction: Record<string, { production: number; appointments: number }> = {};
    
    for (const apt of appointments) {
      const providerId = apt.providerId || 'unassigned';
      if (!providerProduction[providerId]) {
        providerProduction[providerId] = { production: 0, appointments: 0 };
      }
      providerProduction[providerId].production += apt.production || 0;
      providerProduction[providerId].appointments += 1;
    }

    return {
      totalProduction,
      totalAppointments,
      avgProductionPerVisit,
      appointments: enrichedAppointments,
      providerProduction,
    };
  },
});
