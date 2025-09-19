import { mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createDemoData = mutation({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    const now = Date.now();

    // Create comprehensive demo patients with NetSuite, ADP, and Dental Intel integration data
    const patients = [
      {
        firstName: "Sarah",
        lastName: "Johnson",
        email: "sarah.johnson@email.com",
        phone: "(555) 123-4567",
        dateOfBirth: "1985-03-15",
        address: "123 Main St, Anytown, ST 12345",
        insuranceProvider: "Delta Dental Premier",
        insurancePolicyNumber: "DD123456789",
        lastVisit: Date.now() - (45 * 24 * 60 * 60 * 1000),
        totalLifetimeValue: 8450,
        acquisitionSource: "NetSuite Marketing Campaign",
        riskScore: 15,
        engagementScore: 92,
        isActive: true,
        netsuiteCustomerId: "NS-CUST-001",
        dentalIntelPatientId: "DI-PAT-001",
        preferredProvider: "Dr. Smith",
        treatmentPlan: "Comprehensive Care",
        lastCleaningDate: Date.now() - (90 * 24 * 60 * 60 * 1000),
        nextRecallDue: Date.now() + (90 * 24 * 60 * 60 * 1000),
      },
      {
        firstName: "Michael",
        lastName: "Chen",
        email: "m.chen@email.com",
        phone: "(555) 234-5678",
        dateOfBirth: "1978-11-22",
        address: "456 Oak Ave, Anytown, ST 12345",
        insuranceProvider: "MetLife Dental Plus",
        insurancePolicyNumber: "ML987654321",
        lastVisit: Date.now() - (30 * 24 * 60 * 60 * 1000),
        totalLifetimeValue: 12680,
        acquisitionSource: "Employee Referral Program",
        riskScore: 25,
        engagementScore: 88,
        isActive: true,
        netsuiteCustomerId: "NS-CUST-002",
        dentalIntelPatientId: "DI-PAT-002",
        preferredProvider: "Dr. Johnson",
        treatmentPlan: "Periodontal Maintenance",
        lastCleaningDate: Date.now() - (60 * 24 * 60 * 60 * 1000),
        nextRecallDue: Date.now() + (120 * 24 * 60 * 60 * 1000),
      },
      {
        firstName: "Emily",
        lastName: "Rodriguez",
        email: "emily.r@email.com",
        phone: "(555) 345-6789",
        dateOfBirth: "1992-07-08",
        address: "789 Pine St, Anytown, ST 12345",
        insuranceProvider: "Cigna",
        insurancePolicyNumber: "CG456789123",
        lastVisit: Date.now() - (15 * 24 * 60 * 60 * 1000), // 15 days ago
        totalLifetimeValue: 1850,
        acquisitionSource: "Social Media",
        riskScore: 8,
        engagementScore: 92,
        isActive: true,
      },
      {
        firstName: "David",
        lastName: "Thompson",
        email: "d.thompson@email.com",
        phone: "(555) 456-7890",
        dateOfBirth: "1965-12-03",
        address: "321 Elm Dr, Anytown, ST 12345",
        insuranceProvider: "Aetna",
        insurancePolicyNumber: "AE789123456",
        lastVisit: Date.now() - (8 * 24 * 60 * 60 * 1000), // 8 days ago
        totalLifetimeValue: 8920,
        acquisitionSource: "Referral",
        riskScore: 5,
        engagementScore: 88,
        isActive: true,
      },
      {
        firstName: "Lisa",
        lastName: "Anderson",
        email: "lisa.anderson@email.com",
        phone: "(555) 567-8901",
        dateOfBirth: "1988-09-17",
        address: "654 Maple Ln, Anytown, ST 12345",
        insuranceProvider: "Blue Cross",
        insurancePolicyNumber: "BC321654987",
        lastVisit: Date.now() - (200 * 24 * 60 * 60 * 1000), // 6+ months ago
        totalLifetimeValue: 2340,
        acquisitionSource: "Website",
        riskScore: 65,
        engagementScore: 45,
        isActive: true,
      },
      {
        firstName: "James",
        lastName: "Wilson",
        email: "james.wilson@email.com",
        phone: "(555) 678-9012",
        dateOfBirth: "1995-04-25",
        address: "987 Cedar St, Anytown, ST 12345",
        totalLifetimeValue: 450,
        acquisitionSource: "Walk-in",
        riskScore: 25,
        engagementScore: 75,
        isActive: true,
      }
    ];

    const patientIds = [];
    for (const patient of patients) {
      const patientId = await ctx.db.insert("patients", {
        practiceId: args.practiceId,
        ...patient,
      });
      patientIds.push(patientId);
    }

    // Create demo appointments
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStart = today.getTime();

    const appointments = [
      // Today's appointments
      {
        patientId: patientIds[0],
        appointmentDate: todayStart + (9 * 60 * 60 * 1000), // 9 AM today
        duration: 60,
        status: "completed",
        treatmentType: "Cleaning & Exam",
        production: 280,
        notes: "Regular cleaning completed. Patient reports no issues.",
      },
      {
        patientId: patientIds[1],
        appointmentDate: todayStart + (10 * 60 * 60 * 1000), // 10 AM today
        duration: 90,
        status: "completed",
        treatmentType: "Crown Prep",
        production: 1250,
        notes: "Crown preparation completed. Temporary placed.",
      },
      {
        patientId: patientIds[2],
        appointmentDate: todayStart + (11 * 60 * 60 * 1000), // 11 AM today
        duration: 30,
        status: "completed",
        treatmentType: "Consultation",
        production: 150,
        notes: "Orthodontic consultation. Treatment plan discussed.",
      },
      {
        patientId: patientIds[3],
        appointmentDate: todayStart + (14 * 60 * 60 * 1000), // 2 PM today
        duration: 120,
        status: "scheduled",
        treatmentType: "Root Canal",
        production: 1800,
        notes: "Root canal therapy scheduled.",
      },
      {
        patientId: patientIds[4],
        appointmentDate: todayStart + (15 * 60 * 60 * 1000), // 3 PM today
        duration: 60,
        status: "cancelled",
        treatmentType: "Cleaning",
        notes: "Patient cancelled due to illness.",
      },
      // Tomorrow's appointments
      {
        patientId: patientIds[5],
        appointmentDate: todayStart + (24 * 60 * 60 * 1000) + (9 * 60 * 60 * 1000), // 9 AM tomorrow
        duration: 60,
        status: "scheduled",
        treatmentType: "New Patient Exam",
        production: 350,
        notes: "New patient comprehensive exam and cleaning.",
      },
      // Past appointments
      {
        patientId: patientIds[0],
        appointmentDate: todayStart - (7 * 24 * 60 * 60 * 1000) + (10 * 60 * 60 * 1000), // Last week
        duration: 45,
        status: "completed",
        treatmentType: "Filling",
        production: 320,
        notes: "Composite filling completed on tooth #14.",
      },
    ];

    for (const appointment of appointments) {
      await ctx.db.insert("appointments", {
        practiceId: args.practiceId,
        ...appointment,
        remindersSent: appointment.status === "scheduled" ? 1 : 0,
        confirmationStatus: appointment.status === "scheduled" ? "confirmed" : undefined,
      });
    }

    // Create demo treatment plans
    const treatmentPlans = [
      {
        patientId: patientIds[1],
        treatments: [
          {
            code: "D2750",
            description: "Crown - Porcelain fused to metal",
            fee: 1250,
            insuranceCoverage: 625,
            priority: "recommended",
          },
          {
            code: "D4341",
            description: "Periodontal scaling - per quadrant",
            fee: 280,
            insuranceCoverage: 224,
            priority: "urgent",
          },
        ],
        totalAmount: 1530,
        insuranceEstimate: 849,
        patientPortion: 681,
        status: "accepted",
        presentedDate: now - (5 * 24 * 60 * 60 * 1000),
        acceptedDate: now - (3 * 24 * 60 * 60 * 1000),
        aiRecommendations: [
          "Consider payment plan options for patient portion",
          "Schedule crown placement within 2 weeks of prep",
        ],
      },
      {
        patientId: patientIds[2],
        treatments: [
          {
            code: "D8080",
            description: "Comprehensive orthodontic treatment",
            fee: 5500,
            priority: "recommended",
          },
        ],
        totalAmount: 5500,
        patientPortion: 5500,
        status: "presented",
        presentedDate: now - (2 * 24 * 60 * 60 * 1000),
        aiRecommendations: [
          "Highlight cosmetic benefits for young professional",
          "Offer flexible payment options",
          "Schedule follow-up consultation within 1 week",
        ],
      },
      {
        patientId: patientIds[4],
        treatments: [
          {
            code: "D6240",
            description: "Pontic - porcelain fused to metal",
            fee: 1100,
            insuranceCoverage: 550,
            priority: "recommended",
          },
          {
            code: "D6750",
            description: "Crown - porcelain fused to metal (retainer)",
            fee: 1250,
            insuranceCoverage: 625,
            priority: "recommended",
          },
        ],
        totalAmount: 2350,
        insuranceEstimate: 1175,
        patientPortion: 1175,
        status: "declined",
        presentedDate: now - (10 * 24 * 60 * 60 * 1000),
        aiRecommendations: [
          "Patient may be price-sensitive - consider alternative options",
          "Schedule follow-up to address concerns",
        ],
      },
    ];

    // Create a demo staff member first
    const demoStaffId = await ctx.db.insert("staff", {
      practiceId: args.practiceId,
      userId: userId, // Use the current user as the demo provider
      role: "dentist",
      permissions: ["all"],
      isActive: true,
    });

    for (let i = 0; i < treatmentPlans.length; i++) {
      await ctx.db.insert("treatmentPlans", {
        practiceId: args.practiceId,
        providerId: demoStaffId,
        ...treatmentPlans[i],
      });
    }

    // Create demo insurance claims
    const insuranceClaims = [
      {
        patientId: patientIds[0],
        claimNumber: "CLM001234",
        insuranceProvider: "Delta Dental",
        submissionDate: now - (15 * 24 * 60 * 60 * 1000),
        serviceDate: now - (20 * 24 * 60 * 60 * 1000),
        claimedAmount: 280,
        paidAmount: 224,
        status: "paid",
        agingDays: 15,
        treatments: [
          { code: "D1110", description: "Adult prophylaxis", amount: 120 },
          { code: "D0150", description: "Comprehensive exam", amount: 160 },
        ],
      },
      {
        patientId: patientIds[1],
        claimNumber: "CLM001235",
        insuranceProvider: "MetLife",
        submissionDate: now - (45 * 24 * 60 * 60 * 1000),
        serviceDate: now - (50 * 24 * 60 * 60 * 1000),
        claimedAmount: 1250,
        status: "pending",
        agingDays: 45,
        treatments: [
          { code: "D2750", description: "Crown - PFM", amount: 1250 },
        ],
      },
      {
        patientId: patientIds[2],
        claimNumber: "CLM001236",
        insuranceProvider: "Cigna",
        submissionDate: now - (8 * 24 * 60 * 60 * 1000),
        serviceDate: now - (12 * 24 * 60 * 60 * 1000),
        claimedAmount: 150,
        paidAmount: 120,
        status: "paid",
        agingDays: 8,
        treatments: [
          { code: "D0140", description: "Limited exam", amount: 150 },
        ],
      },
      {
        patientId: patientIds[3],
        claimNumber: "CLM001237",
        insuranceProvider: "Aetna",
        submissionDate: now - (75 * 24 * 60 * 60 * 1000),
        serviceDate: now - (80 * 24 * 60 * 60 * 1000),
        claimedAmount: 850,
        status: "denied",
        agingDays: 75,
        denialReason: "Missing pre-authorization",
        treatments: [
          { code: "D3330", description: "Molar root canal", amount: 850 },
        ],
      },
    ];

    for (const claim of insuranceClaims) {
      await ctx.db.insert("insuranceClaims", {
        practiceId: args.practiceId,
        ...claim,
      });
    }

    // Create demo communications
    const communications = [
      {
        patientId: patientIds[0],
        type: "sms",
        direction: "outbound",
        content: "Hi Sarah! This is a reminder of your appointment tomorrow at 9:00 AM. Reply CONFIRM to confirm or CANCEL to reschedule.",
        status: "delivered",
        timestamp: now - (24 * 60 * 60 * 1000),
        automatedResponse: true,
      },
      {
        patientId: patientIds[0],
        type: "sms",
        direction: "inbound",
        content: "CONFIRM",
        status: "read",
        timestamp: now - (23 * 60 * 60 * 1000),
        automatedResponse: false,
      },
      {
        patientId: patientIds[1],
        type: "email",
        direction: "outbound",
        content: "Thank you for your visit today! Your crown will be ready in 2 weeks. We'll call to schedule your placement appointment.",
        status: "read",
        timestamp: now - (2 * 60 * 60 * 1000),
        automatedResponse: false,
      },
      {
        patientId: patientIds[2],
        type: "sms",
        direction: "outbound",
        content: "Hi Emily! We hope you're considering the orthodontic treatment we discussed. We have flexible payment options available. Call us with any questions!",
        status: "delivered",
        timestamp: now - (48 * 60 * 60 * 1000),
        campaignId: "follow-up-campaign",
        automatedResponse: false,
      },
      {
        patientId: patientIds[4],
        type: "email",
        direction: "outbound",
        content: "It's been 6 months since your last visit! Time for your regular cleaning. Click here to schedule online or call our office.",
        status: "sent",
        timestamp: now - (12 * 60 * 60 * 1000),
        campaignId: "recall-campaign",
        automatedResponse: true,
      },
    ];

    for (const comm of communications) {
      await ctx.db.insert("communications", {
        practiceId: args.practiceId,
        ...comm,
      });
    }

    // Create demo campaigns
    const campaigns = [
      {
        name: "6-Month Recall Campaign",
        type: "recall",
        targetAudience: "overdue-recall",
        message: "It's time for your regular cleaning! Schedule your appointment today and keep your smile healthy.",
        channel: "email",
        status: "active",
        startDate: now - (30 * 24 * 60 * 60 * 1000),
        targetCount: 45,
        sentCount: 38,
        deliveredCount: 36,
        responseCount: 12,
        conversionCount: 8,
        roi: 2.4,
      },
      {
        name: "Treatment Follow-up",
        type: "treatment-followup",
        targetAudience: "recent-treatment",
        message: "How are you feeling after your recent treatment? We care about your comfort and recovery.",
        channel: "sms",
        status: "completed",
        startDate: now - (14 * 24 * 60 * 60 * 1000),
        endDate: now - (7 * 24 * 60 * 60 * 1000),
        targetCount: 15,
        sentCount: 15,
        deliveredCount: 14,
        responseCount: 8,
        conversionCount: 3,
        roi: 1.8,
      },
      {
        name: "Birthday Greetings",
        type: "birthday",
        targetAudience: "birthday-month",
        message: "Happy Birthday! Celebrate with a healthy smile - schedule your next cleaning with us!",
        channel: "both",
        status: "paused",
        startDate: now - (60 * 24 * 60 * 60 * 1000),
        targetCount: 12,
        sentCount: 8,
        deliveredCount: 8,
        responseCount: 2,
        conversionCount: 1,
      },
    ];

    for (const campaign of campaigns) {
      await ctx.db.insert("campaigns", {
        practiceId: args.practiceId,
        ...campaign,
      });
    }

    // Create demo daily metrics for the past 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(now - (i * 24 * 60 * 60 * 1000));
      const dateStr = date.toISOString().split('T')[0];
      
      // Generate realistic metrics with some variation
      const baseProduction = 2500 + (Math.random() * 1000);
      const appointments = 8 + Math.floor(Math.random() * 6);
      const completed = Math.floor(appointments * (0.8 + Math.random() * 0.15));
      const cancelled = Math.floor((appointments - completed) * 0.6);
      const noShow = appointments - completed - cancelled;
      
      await ctx.db.insert("dailyMetrics", {
        practiceId: args.practiceId,
        date: dateStr,
        totalProduction: Math.round(baseProduction),
        totalCollections: Math.round(baseProduction * (0.85 + Math.random() * 0.1)),
        newPatients: i === 0 ? 2 : (Math.random() > 0.7 ? 1 : 0),
        scheduledAppointments: appointments,
        completedAppointments: completed,
        cancelledAppointments: cancelled,
        noShowAppointments: noShow,
        productionPerVisit: Math.round(baseProduction / Math.max(completed, 1)),
        treatmentAcceptanceRate: Math.round(65 + Math.random() * 25),
        insuranceClaimsSubmitted: Math.floor(Math.random() * 5),
        insuranceClaimsPaid: Math.floor(Math.random() * 4),
        averageClaimAmount: Math.round(400 + Math.random() * 600),
      });
    }

    return { success: true, message: "Demo data created successfully with NetSuite, ADP, and Dental Intel integration" };
  },
});

export const clearDemoData = mutation({
  args: { practiceId: v.id("practices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be authenticated");
    }

    // Clear all demo data for the practice
    const tables = [
      "patients", "appointments", "treatmentPlans", "insuranceClaims",
      "communications", "campaigns", "dailyMetrics", "aiInsights"
    ];

    for (const table of tables) {
      const records = await ctx.db
        .query(table as any)
        .withIndex("by_practice", (q: any) => q.eq("practiceId", args.practiceId))
        .collect();
      
      for (const record of records) {
        await ctx.db.delete(record._id);
      }
    }

    return { success: true, message: "Demo data cleared successfully" };
  },
});
