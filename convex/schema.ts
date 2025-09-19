import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // Practice Management
  practices: defineTable({
    name: v.string(),
    address: v.string(),
    phone: v.string(),
    email: v.string(),
    timezone: v.string(),
    pmsIntegration: v.optional(v.string()), // "dentrix", "eaglesoft", "opendental"
    subscriptionTier: v.string(), // "starter", "professional", "enterprise"
    isActive: v.boolean(),
    ownerId: v.id("users"),
  }).index("by_owner", ["ownerId"]),

  // Staff and Users
  staff: defineTable({
    practiceId: v.id("practices"),
    userId: v.id("users"),
    role: v.string(), // "dentist", "hygienist", "assistant", "admin", "manager"
    permissions: v.array(v.string()),
    isActive: v.boolean(),
  }).index("by_practice", ["practiceId"]),

  // Patient Management
  patients: defineTable({
    practiceId: v.id("practices"),
    firstName: v.string(),
    lastName: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    dateOfBirth: v.optional(v.string()),
    address: v.optional(v.string()),
    insuranceProvider: v.optional(v.string()),
    insurancePolicyNumber: v.optional(v.string()),
    lastVisit: v.optional(v.number()),
    nextAppointment: v.optional(v.number()),
    totalLifetimeValue: v.number(),
    acquisitionCost: v.optional(v.number()),
    acquisitionSource: v.optional(v.string()),
    riskScore: v.optional(v.number()), // AI-calculated churn risk
    engagementScore: v.optional(v.number()),
    isActive: v.boolean(),
  }).index("by_practice", ["practiceId"])
    .index("by_practice_and_phone", ["practiceId", "phone"])
    .index("by_practice_and_email", ["practiceId", "email"]),

  // Appointments
  appointments: defineTable({
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    providerId: v.optional(v.id("staff")),
    appointmentDate: v.number(),
    duration: v.number(), // minutes
    status: v.string(), // "scheduled", "confirmed", "completed", "cancelled", "no-show"
    treatmentType: v.string(),
    production: v.optional(v.number()),
    notes: v.optional(v.string()),
    remindersSent: v.number(),
    confirmationStatus: v.optional(v.string()),
  }).index("by_practice", ["practiceId"])
    .index("by_practice_and_date", ["practiceId", "appointmentDate"])
    .index("by_patient", ["patientId"]),

  // Treatment Plans
  treatmentPlans: defineTable({
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    providerId: v.id("staff"),
    treatments: v.array(v.object({
      code: v.string(),
      description: v.string(),
      fee: v.number(),
      insuranceCoverage: v.optional(v.number()),
      priority: v.string(), // "urgent", "recommended", "optional"
    })),
    totalAmount: v.number(),
    insuranceEstimate: v.optional(v.number()),
    patientPortion: v.number(),
    status: v.string(), // "presented", "accepted", "declined", "in-progress", "completed"
    presentedDate: v.number(),
    acceptedDate: v.optional(v.number()),
    aiRecommendations: v.optional(v.array(v.string())),
  }).index("by_practice", ["practiceId"])
    .index("by_patient", ["patientId"])
    .index("by_status", ["status"]),

  // Insurance Claims
  insuranceClaims: defineTable({
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    claimNumber: v.string(),
    insuranceProvider: v.string(),
    submissionDate: v.number(),
    serviceDate: v.number(),
    claimedAmount: v.number(),
    paidAmount: v.optional(v.number()),
    status: v.string(), // "submitted", "pending", "paid", "denied", "appealed"
    agingDays: v.number(),
    denialReason: v.optional(v.string()),
    treatments: v.array(v.object({
      code: v.string(),
      description: v.string(),
      amount: v.number(),
    })),
  }).index("by_practice", ["practiceId"])
    .index("by_practice_and_status", ["practiceId", "status"])
    .index("by_aging", ["agingDays"]),

  // Patient Communications
  communications: defineTable({
    practiceId: v.id("practices"),
    patientId: v.id("patients"),
    type: v.string(), // "sms", "email", "call", "portal"
    direction: v.string(), // "inbound", "outbound"
    content: v.string(),
    status: v.string(), // "sent", "delivered", "read", "replied", "failed"
    timestamp: v.number(),
    campaignId: v.optional(v.string()),
    automatedResponse: v.boolean(),
  }).index("by_practice", ["practiceId"])
    .index("by_patient", ["patientId"])
    .index("by_practice_and_type", ["practiceId", "type"]),

  // Analytics and KPIs
  dailyMetrics: defineTable({
    practiceId: v.id("practices"),
    date: v.string(), // YYYY-MM-DD
    totalProduction: v.number(),
    totalCollections: v.number(),
    newPatients: v.number(),
    scheduledAppointments: v.number(),
    completedAppointments: v.number(),
    cancelledAppointments: v.number(),
    noShowAppointments: v.number(),
    productionPerVisit: v.number(),
    treatmentAcceptanceRate: v.number(),
    insuranceClaimsSubmitted: v.number(),
    insuranceClaimsPaid: v.number(),
    averageClaimAmount: v.number(),
  }).index("by_practice", ["practiceId"])
    .index("by_practice_and_date", ["practiceId", "date"]),

  // AI Insights and Recommendations
  aiInsights: defineTable({
    practiceId: v.id("practices"),
    type: v.string(), // "scheduling", "marketing", "financial", "operational"
    title: v.string(),
    description: v.string(),
    impact: v.string(), // "high", "medium", "low"
    confidence: v.number(), // 0-100
    actionItems: v.array(v.string()),
    metrics: v.object({
      currentValue: v.number(),
      projectedValue: v.number(),
      improvementPercentage: v.number(),
    }),
    status: v.string(), // "new", "viewed", "implemented", "dismissed"
    generatedAt: v.number(),
    expiresAt: v.optional(v.number()),
  }).index("by_practice", ["practiceId"])
    .index("by_practice_and_type", ["practiceId", "type"])
    .index("by_status", ["status"]),

  // Marketing Campaigns
  campaigns: defineTable({
    practiceId: v.id("practices"),
    name: v.string(),
    type: v.string(), // "recall", "treatment-followup", "birthday", "review-request"
    targetAudience: v.string(),
    message: v.string(),
    channel: v.string(), // "sms", "email", "both"
    status: v.string(), // "draft", "active", "paused", "completed"
    startDate: v.number(),
    endDate: v.optional(v.number()),
    targetCount: v.number(),
    sentCount: v.number(),
    deliveredCount: v.number(),
    responseCount: v.number(),
    conversionCount: v.number(),
    roi: v.optional(v.number()),
  }).index("by_practice", ["practiceId"])
    .index("by_status", ["status"]),

  // System Integrations
  integrations: defineTable({
    practiceId: v.id("practices"),
    name: v.string(),
    type: v.string(), // "api", "webhook", "database", "file", "custom"
    provider: v.string(),
    description: v.optional(v.string()),
    status: v.string(), // "inactive", "connected", "error", "syncing", "warning"
    config: v.any(), // Flexible config object
    mappings: v.array(v.any()), // Field mappings
    syncSettings: v.any(), // Sync configuration
    lastSync: v.optional(v.number()),
    errorCount: v.number(),
    totalSyncs: v.number(),
    isActive: v.boolean(),
  }).index("by_practice", ["practiceId"])
    .index("by_type", ["type"])
    .index("by_provider", ["provider"]),

  // Integration Logs
  integrationLogs: defineTable({
    integrationId: v.id("integrations"),
    operation: v.string(),
    status: v.string(),
    recordsProcessed: v.number(),
    errorCount: v.number(),
    errors: v.optional(v.array(v.string())),
    timestamp: v.number(),
  }).index("by_integration", ["integrationId"]),

  // Webhooks
  webhooks: defineTable({
    practiceId: v.id("practices"),
    integrationId: v.optional(v.id("integrations")),
    event: v.string(),
    url: v.string(),
    secret: v.optional(v.string()),
    headers: v.record(v.string(), v.string()),
    isActive: v.boolean(),
    deliveryCount: v.number(),
    failureCount: v.number(),
    lastDelivery: v.optional(v.number()),
  }).index("by_practice", ["practiceId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
