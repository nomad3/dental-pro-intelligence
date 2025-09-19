import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getPatients = query({
  args: { 
    practiceId: v.id("practices"),
    search: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    let query = ctx.db
      .query("patients")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.eq(q.field("isActive"), true));

    if (args.search) {
      // Simple search implementation - in production, use full-text search
      query = query.filter((q) => 
        q.or(
          q.eq(q.field("firstName"), args.search),
          q.eq(q.field("lastName"), args.search),
          q.eq(q.field("phone"), args.search),
          q.eq(q.field("email"), args.search)
        )
      );
    }

    const patients = await query
      .order("desc")
      .take(args.limit || 50);

    return patients;
  },
});

export const createPatient = mutation({
  args: {
    practiceId: v.id("practices"),
    firstName: v.string(),
    lastName: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    dateOfBirth: v.optional(v.string()),
    address: v.optional(v.string()),
    insuranceProvider: v.optional(v.string()),
    insurancePolicyNumber: v.optional(v.string()),
    acquisitionSource: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const patientId = await ctx.db.insert("patients", {
      ...args,
      totalLifetimeValue: 0,
      acquisitionCost: 0,
      riskScore: 50, // Default medium risk
      engagementScore: 50, // Default medium engagement
      isActive: true,
    });

    return patientId;
  },
});

export const getPatientDetails = query({
  args: { patientId: v.id("patients") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      return null;
    }

    // Get patient's appointments
    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .take(10);

    // Get patient's treatment plans
    const treatmentPlans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .take(5);

    // Get recent communications
    const communications = await ctx.db
      .query("communications")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .take(10);

    return {
      patient,
      appointments,
      treatmentPlans,
      communications,
    };
  },
});
