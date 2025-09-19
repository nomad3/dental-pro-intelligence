import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getAppointments = query({
  args: { 
    practiceId: v.id("practices"),
    startDate: v.optional(v.number()),
    endDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    let query = ctx.db
      .query("appointments")
      .withIndex("by_practice", (q) => q.eq("practiceId", args.practiceId));

    if (args.startDate !== undefined) {
      query = query.filter((q) => q.gte(q.field("appointmentDate"), args.startDate!));
    }

    if (args.endDate !== undefined) {
      query = query.filter((q) => q.lte(q.field("appointmentDate"), args.endDate!));
    }

    const appointments = await query.order("asc").collect();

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

    return enrichedAppointments;
  },
});

export const createAppointment = mutation({
  args: {
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    providerId: v.optional(v.id("staff")),
    appointmentDate: v.number(),
    duration: v.number(),
    treatmentType: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const appointmentId = await ctx.db.insert("appointments", {
      ...args,
      status: "scheduled",
      remindersSent: 0,
    });

    return appointmentId;
  },
});

export const updateAppointmentStatus = mutation({
  args: {
    appointmentId: v.id("appointments"),
    status: v.string(),
    production: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    await ctx.db.patch(args.appointmentId, {
      status: args.status,
      production: args.production,
      notes: args.notes,
    });
  },
});
