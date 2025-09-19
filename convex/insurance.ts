import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getClaims = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const claims = await ctx.db
      .query("insuranceClaims")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .order("desc")
      .collect();

    return claims;
  },
});

export const createClaim = mutation({
  args: {
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    claimNumber: v.string(),
    insuranceProvider: v.string(),
    serviceDate: v.number(),
    claimedAmount: v.number(),
    treatments: v.array(v.object({
      code: v.string(),
      description: v.string(),
      amount: v.number(),
    })),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    // Calculate aging days from service date
    const agingDays = Math.floor((Date.now() - args.serviceDate) / (1000 * 60 * 60 * 24));

    const claimId = await ctx.db.insert("insuranceClaims", {
      ...args,
      submissionDate: Date.now(),
      status: "submitted",
      agingDays,
    });

    return claimId;
  },
});

export const updateClaimStatus = mutation({
  args: {
    claimId: v.id("insuranceClaims"),
    status: v.string(),
    paidAmount: v.optional(v.number()),
    denialReason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const updateData: any = {
      status: args.status,
    };

    if (args.paidAmount !== undefined) {
      updateData.paidAmount = args.paidAmount;
    }

    if (args.denialReason !== undefined) {
      updateData.denialReason = args.denialReason;
    }

    await ctx.db.patch(args.claimId, updateData);
  },
});

export const getClaimsByStatus = query({
  args: { 
    practiceId: v.id("practices"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const claims = await ctx.db
      .query("insuranceClaims")
      .withIndex("by_practice_and_status", (q) => 
        q.eq("practiceId", args.practiceId).eq("status", args.status)
      )
      .order("desc")
      .collect();

    return claims;
  },
});

export const getAgingClaims = query({
  args: { 
    practiceId: v.id("practices"),
    minAgingDays: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const claims = await ctx.db
      .query("insuranceClaims")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.gte(q.field("agingDays"), args.minAgingDays))
      .order("desc")
      .collect();

    return claims;
  },
});
