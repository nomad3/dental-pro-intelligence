import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { api } from "./_generated/api";

export const getDashboardMetrics = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    // Get current date metrics
    const today = new Date().toISOString().split('T')[0];
    const todayMetrics = await ctx.db
      .query("dailyMetrics")
      .withIndex("by_practice_and_date", (q) => 
        q.eq("practiceId", args.practiceId).eq("date", today)
      )
      .first();

    // Get recent appointments
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    const todayAppointments = await ctx.db
      .query("appointments")
      .withIndex("by_practice_and_date", (q) => 
        q.eq("practiceId", args.practiceId).gte("appointmentDate", startOfDay.getTime())
      )
      .collect();

    // Get pending insurance claims
    const pendingClaims = await ctx.db
      .query("insuranceClaims")
      .withIndex("by_practice_and_status", (q) => 
        q.eq("practiceId", args.practiceId).eq("status", "pending")
      )
      .collect();

    // Calculate aging claims
    const agingClaims = pendingClaims.filter(claim => claim.agingDays > 30);

    // Get recent patients
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    const newPatients = await ctx.db
      .query("patients")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.gte(q.field("_creationTime"), thirtyDaysAgo))
      .collect();

    // Get treatment plans
    const pendingTreatmentPlans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_status", (q) => q.eq("status", "presented"))
      .filter((q) => q.eq(q.field("practiceId"), args.practiceId))
      .collect();

    return {
      todayMetrics: todayMetrics || {
        totalProduction: 0,
        totalCollections: 0,
        scheduledAppointments: 0,
        completedAppointments: 0,
        productionPerVisit: 0,
        treatmentAcceptanceRate: 0,
      },
      todayAppointments: {
        total: todayAppointments.length,
        completed: todayAppointments.filter(a => a.status === "completed").length,
        cancelled: todayAppointments.filter(a => a.status === "cancelled").length,
        noShow: todayAppointments.filter(a => a.status === "no-show").length,
      },
      insurance: {
        pendingClaims: pendingClaims.length,
        agingClaims: agingClaims.length,
        totalPendingAmount: pendingClaims.reduce((sum, claim) => sum + claim.claimedAmount, 0),
      },
      patients: {
        newThisMonth: newPatients.length,
        totalActive: await ctx.db
          .query("patients")
          .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
          .filter((q) => q.eq(q.field("isActive"), true))
          .collect()
          .then(patients => patients.length),
      },
      treatmentPlans: {
        pending: pendingTreatmentPlans.length,
        totalValue: pendingTreatmentPlans.reduce((sum, plan) => sum + plan.totalAmount, 0),
      },
    };
  },
});

export const getAIInsights = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const insights = await ctx.db
      .query("aiInsights")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.neq(q.field("status"), "dismissed"))
      .order("desc")
      .take(10);

    return insights;
  },
});

export const generateAIInsights = action({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    // This would integrate with OpenAI to generate insights
    // For now, we'll create sample insights
    
    const sampleInsights = [
      {
        type: "scheduling",
        title: "Optimize Hygiene Scheduling",
        description: "Analysis shows 23% of hygiene appointments are scheduled during low-demand hours. Redistributing these appointments could increase production by 12%.",
        impact: "high",
        confidence: 87,
        actionItems: [
          "Move Tuesday 2-4 PM hygiene slots to Thursday mornings",
          "Offer incentives for off-peak hygiene appointments",
          "Block prime time slots for higher-value procedures"
        ],
        metrics: {
          currentValue: 2850,
          projectedValue: 3192,
          improvementPercentage: 12,
        },
        status: "new",
        generatedAt: Date.now(),
      },
      {
        type: "marketing",
        title: "Target Overdue Treatment Plans",
        description: "47 patients have treatment plans over 90 days old worth $89,400. A targeted SMS campaign could recover 25-30% of this revenue.",
        impact: "high",
        confidence: 92,
        actionItems: [
          "Send personalized SMS reminders about pending treatments",
          "Offer flexible payment plans for high-value cases",
          "Schedule follow-up calls for treatments over $2,000"
        ],
        metrics: {
          currentValue: 0,
          projectedValue: 22350,
          improvementPercentage: 25,
        },
        status: "new",
        generatedAt: Date.now(),
      },
      {
        type: "financial",
        title: "Insurance Claim Follow-up",
        description: "12 insurance claims totaling $18,750 have been pending for over 45 days. Immediate follow-up could accelerate payment.",
        impact: "medium",
        confidence: 95,
        actionItems: [
          "Call insurance companies for pending claims over 45 days",
          "Submit additional documentation for denied claims",
          "Consider electronic claim resubmission for faster processing"
        ],
        metrics: {
          currentValue: 18750,
          projectedValue: 16875,
          improvementPercentage: 90,
        },
        status: "new",
        generatedAt: Date.now(),
      }
    ];

    // Insert insights into database
    for (const insight of sampleInsights) {
      await ctx.runMutation(api.analytics.createInsight, {
        practiceId: args.practiceId,
        ...insight,
      });
    }

    return sampleInsights;
  },
});

export const createInsight = mutation({
  args: {
    practiceId: v.id("practices"),
    type: v.string(),
    title: v.string(),
    description: v.string(),
    impact: v.string(),
    confidence: v.number(),
    actionItems: v.array(v.string()),
    metrics: v.object({
      currentValue: v.number(),
      projectedValue: v.number(),
      improvementPercentage: v.number(),
    }),
    status: v.string(),
    generatedAt: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("aiInsights", args);
  },
});

export const updateInsightStatus = mutation({
  args: {
    insightId: v.id("aiInsights"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    await ctx.db.patch(args.insightId, {
      status: args.status,
    });
  },
});
