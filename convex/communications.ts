import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getCommunications = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const communications = await ctx.db
      .query("communications")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .order("desc")
      .take(50);

    return communications;
  },
});

export const sendMessage = mutation({
  args: {
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    type: v.string(),
    content: v.string(),
    campaignId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const messageId = await ctx.db.insert("communications", {
      ...args,
      direction: "outbound",
      status: "sent",
      timestamp: Date.now(),
      automatedResponse: false,
    });

    return messageId;
  },
});

export const getCampaigns = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const campaigns = await ctx.db
      .query("campaigns")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .order("desc")
      .collect();

    return campaigns;
  },
});

export const createCampaign = mutation({
  args: {
    practiceId: v.id("practices"),
    name: v.string(),
    type: v.string(),
    targetAudience: v.string(),
    message: v.string(),
    channel: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    // Get target patient count based on audience
    const patients = await ctx.db
      .query("patients")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();

    let targetCount = patients.length;
    
    // Filter based on target audience
    if (args.targetAudience === "overdue-recall") {
      const sixMonthsAgo = Date.now() - (6 * 30 * 24 * 60 * 60 * 1000);
      targetCount = patients.filter(p => !p.lastVisit || p.lastVisit < sixMonthsAgo).length;
    } else if (args.targetAudience === "new-patients") {
      const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
      targetCount = patients.filter(p => p._creationTime > thirtyDaysAgo).length;
    }

    const campaignId = await ctx.db.insert("campaigns", {
      ...args,
      status: "draft",
      startDate: Date.now(),
      targetCount,
      sentCount: 0,
      deliveredCount: 0,
      responseCount: 0,
      conversionCount: 0,
    });

    return campaignId;
  },
});

export const updateCampaignStatus = mutation({
  args: {
    campaignId: v.id("campaigns"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    await ctx.db.patch(args.campaignId, {
      status: args.status,
    });
  },
});

export const getIntegrations = query({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    return await ctx.db
      .query("integrations")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId))
      .collect();
  },
});
