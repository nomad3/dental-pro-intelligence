import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createPractice = mutation({
  args: {
    name: v.string(),
    address: v.string(),
    phone: v.string(),
    email: v.string(),
    timezone: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const practiceId = await ctx.db.insert("practices", {
      ...args,
      pmsIntegration: undefined,
      subscriptionTier: "starter",
      isActive: true,
      ownerId: userId,
    });

    // Add the owner as admin staff
    await ctx.db.insert("staff", {
      practiceId,
      userId,
      role: "admin",
      permissions: ["all"],
      isActive: true,
    });

    return practiceId;
  },
});

export const getUserPractices = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const practices = await ctx.db
      .query("practices")
      .withIndex("by_owner", (q) => q.eq("ownerId", userId))
      .collect();

    return practices;
  },
});

export const getPracticeById = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const practice = await ctx.db.get(args.practiceId);
    if (!practice) {
      return null;
    }

    // Check if user has access to this practice
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.eq(q.field("userId"), userId))
      .first();

    if (!staff && practice.ownerId !== userId) {
      throw new Error("Access denied");
    }

    return practice;
  },
});
