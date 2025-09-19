import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getTreatmentPlans = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const plans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .order("desc")
      .collect();

    return plans;
  },
});

export const createTreatmentPlan = mutation({
  args: {
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    treatments: v.array(v.object({
      code: v.string(),
      description: v.string(),
      fee: v.number(),
      insuranceCoverage: v.optional(v.number()),
      priority: v.string(),
    })),
    totalAmount: v.number(),
    insuranceEstimate: v.optional(v.number()),
    patientPortion: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    // Get current user as provider
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.eq(q.field("userId"), userId))
      .first();

    if (!staff) {
      throw new Error("User is not staff at this practice");
    }

    const planId = await ctx.db.insert("treatmentPlans", {
      ...args,
      providerId: staff._id,
      status: "presented",
      presentedDate: Date.now(),
    });

    return planId;
  },
});

export const updateTreatmentPlanStatus = mutation({
  args: {
    planId: v.id("treatmentPlans"),
    status: v.string(),
    acceptedDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const updateData: any = {
      status: args.status,
    };

    if (args.status === "accepted" && !args.acceptedDate) {
      updateData.acceptedDate = Date.now();
    } else if (args.acceptedDate) {
      updateData.acceptedDate = args.acceptedDate;
    }

    await ctx.db.patch(args.planId, updateData);
  },
});

export const getTreatmentPlansByPatient = query({
  args: { patientId: v.id("patients") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const plans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .collect();

    return plans;
  },
});

export const getTreatmentPlansByStatus = query({
  args: { 
    practiceId: v.id("practices"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const plans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .filter((q) => q.eq(q.field("practiceId"), args.practiceId))
      .order("desc")
      .collect();

    return plans;
  },
});
