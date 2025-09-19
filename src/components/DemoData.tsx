import { useState } from "react";
import { MetricsCard } from "./MetricsCard";

interface DemoDataProps {
  onClose: () => void;
}

export function DemoData({ onClose }: DemoDataProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Enhanced demo data with more comprehensive metrics
  const demoMetrics = {
    todayProduction: 8450,
    appointmentsCompleted: 12,
    appointmentsTotal: 15,
    newPatients: 23,
    pendingClaims: 15750,
    monthlyRevenue: 485230,
    operatingExpenses: 312450,
    netProfitMargin: 35.6,
    cashFlow: 172780,
    totalEmployees: 24,
    monthlyPayroll: 98450,
    laborCostRatio: 20.3,
    productivityScore: 94.2,
    caseAcceptanceRate: 78,
    productionPerHour: 485,
    patientRetention: 92,
    benchmarkRanking: "Top 10%",
    collectionRate: 96.5,
    schedulingEfficiency: 89.2,
    treatmentPlanValue: 89400,
    insuranceCollectionRate: 94.8,
    averageTicket: 425,
    newPatientConversion: 85.3,
    referralRate: 23.5,
    cancellationRate: 4.2,
    noShowRate: 2.1,
    reappointmentRate: 87.4
  };

  const demoInsights = [
    {
      id: 1,
      title: "Optimize Hygiene Scheduling",
      description: "Analysis shows 23% of hygiene appointments are scheduled during low-demand hours. Redistributing these appointments could increase production by 12%.",
      impact: "high",
      confidence: 87,
    },
    {
      id: 2,
      title: "Target Overdue Treatment Plans",
      description: "47 patients have treatment plans over 90 days old worth $89,400. A targeted SMS campaign could recover 25-30% of this revenue.",
      impact: "high",
      confidence: 92,
    },
    {
      id: 3,
      title: "Insurance Claim Follow-up",
      description: "12 insurance claims totaling $18,750 have been pending for over 45 days. Immediate follow-up could accelerate payment.",
      impact: "medium",
      confidence: 95,
    },
    {
      id: 4,
      title: "Staff Productivity Optimization",
      description: "Dr. Smith's schedule shows 15% idle time between appointments. Optimizing scheduling could increase daily production by $1,200.",
      impact: "medium",
      confidence: 89,
    },
    {
      id: 5,
      title: "Patient Retention Opportunity",
      description: "85 patients haven't scheduled their next appointment within recommended timeframes. Automated reminders could improve retention by 12%.",
      impact: "high",
      confidence: 91,
    },
  ];

  const demoAppointments = [
    { time: "8:00 AM", patient: "Sarah Johnson", treatment: "Cleaning & Exam", status: "completed", value: "$285" },
    { time: "9:00 AM", patient: "Mike Chen", treatment: "Crown Prep", status: "completed", value: "$1,250" },
    { time: "10:30 AM", patient: "Lisa Rodriguez", treatment: "Root Canal", status: "in-progress", value: "$1,800" },
    { time: "1:00 PM", patient: "David Wilson", treatment: "Filling", status: "scheduled", value: "$320" },
    { time: "2:30 PM", patient: "Emma Davis", treatment: "Cleaning", status: "scheduled", value: "$180" },
    { time: "3:30 PM", patient: "James Miller", treatment: "Consultation", status: "scheduled", value: "$150" },
    { time: "4:00 PM", patient: "Maria Garcia", treatment: "Whitening", status: "scheduled", value: "$450" },
  ];

  const demoPatients = [
    { name: "Sarah Johnson", lastVisit: "Today", nextAppt: "6 months", value: "$2,450", status: "Active" },
    { name: "Mike Chen", lastVisit: "2 weeks ago", nextAppt: "Next week", value: "$5,200", status: "Treatment" },
    { name: "Lisa Rodriguez", lastVisit: "Today", nextAppt: "2 weeks", value: "$3,800", status: "Active" },
    { name: "David Wilson", lastVisit: "1 month ago", nextAppt: "Today", value: "$1,200", status: "Recall" },
    { name: "Emma Davis", lastVisit: "3 months ago", nextAppt: "Today", value: "$850", status: "Hygiene" },
    { name: "James Miller", lastVisit: "New Patient", nextAppt: "Today", value: "$0", status: "New" },
    { name: "Maria Garcia", lastVisit: "6 months ago", nextAppt: "Today", value: "$1,850", status: "Recare" },
  ];

  const tabs = [
    { id: "overview", name: "Executive Dashboard", icon: "📊" },
    { id: "financial", name: "NetSuite Financial", icon: "💼" },
    { id: "workforce", name: "ADP Workforce", icon: "👥" },
    { id: "analytics", name: "Dental Intel", icon: "📈" },
    { id: "appointments", name: "Appointments", icon: "📅" },
    { id: "patients", name: "Patients", icon: "🦷" },
    { id: "insights", name: "AI Insights", icon: "🤖" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span className="text-sm font-medium">🎬 DEMO MODE - Sample Data Only</span>
          <button 
            onClick={onClose} 
            className="bg-white/20 px-4 py-1 rounded-lg text-sm hover:bg-white/30 transition-colors"
          >
            Exit Demo
          </button>
        </div>
      </div>

      {/* Practice Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">DP</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Premier Dental Group (Demo)</h1>
                <p className="text-sm text-gray-500">Enterprise Practice Intelligence Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
              <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-700">Demo Data</span>
              </div>
              <button
                onClick={onClose}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Start Your Trial
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Executive Summary */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg shadow-sm p-6 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Executive Summary</h2>
                  <p className="text-blue-100 mb-4">Real-time business intelligence across all integrated systems</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-2xl font-bold">${demoMetrics.todayProduction.toLocaleString()}</div>
                      <div className="text-sm text-blue-200">Today's Production</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{demoMetrics.productivityScore}%</div>
                      <div className="text-sm text-blue-200">Practice Efficiency</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">${(demoMetrics.monthlyRevenue / 1000).toFixed(0)}K</div>
                      <div className="text-sm text-blue-200">Monthly Revenue</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">18x</div>
                      <div className="text-sm text-blue-200">Platform ROI</div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-blue-200 mb-1">Annual Revenue Under Management</div>
                  <div className="text-3xl font-bold">$5.8M</div>
                </div>
              </div>
            </div>

            {/* Integration Status */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Enterprise Integration Status</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-medium text-gray-900">NetSuite ERP</div>
                    <div className="text-sm text-green-600">Real-time sync • 99.9% uptime</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-medium text-gray-900">ADP Workforce</div>
                    <div className="text-sm text-green-600">Payroll synced • Automated</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-medium text-gray-900">Dental Intel</div>
                    <div className="text-sm text-green-600">Analytics active • AI enabled</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-medium text-gray-900">Local Server</div>
                    <div className="text-sm text-blue-600">Secure sync • HIPAA compliant</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Performance Indicators - Enhanced */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="NetSuite Revenue"
                value={`$${demoMetrics.todayProduction.toLocaleString()}`}
                change="+12%"
                trend="up"
                icon="💼"
                subtitle="Automated GL entries"
              />
              <MetricsCard
                title="ADP Payroll Cost"
                value={`$${demoMetrics.monthlyPayroll.toLocaleString()}`}
                change="+3%"
                trend="up"
                icon="👥"
                subtitle="Real-time labor costs"
              />
              <MetricsCard
                title="Production per Hour"
                value={`$${demoMetrics.productionPerHour}`}
                change="+8%"
                trend="up"
                icon="📈"
                subtitle="Dental Intel analytics"
              />
              <MetricsCard
                title="Platform ROI"
                value="1,800%"
                change="+25%"
                trend="up"
                icon="⚡"
                subtitle="Annual return on investment"
              />
            </div>

            {/* Additional Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Case Acceptance Rate"
                value={`${demoMetrics.caseAcceptanceRate}%`}
                change="+5%"
                trend="up"
                icon="✅"
                subtitle="Treatment plan acceptance"
              />
              <MetricsCard
                title="Collection Rate"
                value={`${demoMetrics.collectionRate}%`}
                change="+2%"
                trend="up"
                icon="💳"
                subtitle="Payment collection efficiency"
              />
              <MetricsCard
                title="Patient Retention"
                value={`${demoMetrics.patientRetention}%`}
                change="+7%"
                trend="up"
                icon="🔄"
                subtitle="6-month retention rate"
              />
              <MetricsCard
                title="Average Ticket"
                value={`$${demoMetrics.averageTicket}`}
                change="+15%"
                trend="up"
                icon="🎫"
                subtitle="Per visit production"
              />
            </div>

            {/* Operational Efficiency Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Scheduling Efficiency"
                value={`${demoMetrics.schedulingEfficiency}%`}
                change="+4%"
                trend="up"
                icon="📅"
                subtitle="Appointment optimization"
              />
              <MetricsCard
                title="New Patient Conversion"
                value={`${demoMetrics.newPatientConversion}%`}
                change="+9%"
                trend="up"
                icon="🆕"
                subtitle="Consultation to treatment"
              />
              <MetricsCard
                title="Referral Rate"
                value={`${demoMetrics.referralRate}%`}
                change="+12%"
                trend="up"
                icon="👨‍👩‍👧‍👦"
                subtitle="Patient referrals monthly"
              />
              <MetricsCard
                title="No-Show Rate"
                value={`${demoMetrics.noShowRate}%`}
                change="-18%"
                trend="down"
                icon="❌"
                subtitle="Missed appointments"
              />
            </div>

            {/* AI Insights */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">AI-Powered Business Intelligence</h2>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                  Demo Data
                </div>
              </div>
              <div className="space-y-4">
                {demoInsights.slice(0, 3).map((insight) => (
                  <div key={insight.id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <h3 className="font-medium text-gray-900">{insight.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        insight.impact === 'high' ? 'bg-red-100 text-red-800' :
                        insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {insight.impact.toUpperCase()} IMPACT
                      </span>
                      <span className="text-xs text-gray-500">
                        {insight.confidence}% confidence
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial & Operational Intelligence */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">NetSuite Financial Intelligence</h3>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-lg">💼</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly Revenue</span>
                    <span className="font-medium text-green-600">${demoMetrics.monthlyRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Operating Expenses</span>
                    <span className="font-medium text-red-600">${demoMetrics.operatingExpenses.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Net Profit Margin</span>
                    <span className="font-medium text-blue-600">{demoMetrics.netProfitMargin}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cash Flow</span>
                    <span className="font-medium text-green-600">+${demoMetrics.cashFlow.toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t">
                  <div className="flex items-center text-xs text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    Real-time NetSuite sync • Last update: 30 seconds ago
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">ADP Workforce Intelligence</h3>
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <span className="text-indigo-600 text-lg">👥</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Employees</span>
                    <span className="font-medium">{demoMetrics.totalEmployees}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly Payroll</span>
                    <span className="font-medium">${demoMetrics.monthlyPayroll.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Labor Cost %</span>
                    <span className="font-medium text-orange-600">{demoMetrics.laborCostRatio}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Productivity Score</span>
                    <span className="font-medium text-green-600">{demoMetrics.productivityScore}%</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t">
                  <div className="flex items-center text-xs text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    ADP automated sync • Payroll processed: 2 hours ago
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Dental Intel Analytics</h3>
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-purple-600 text-lg">📊</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Case Acceptance Rate</span>
                    <span className="font-medium text-green-600">{demoMetrics.caseAcceptanceRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Production per Hour</span>
                    <span className="font-medium text-blue-600">${demoMetrics.productionPerHour}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Patient Retention</span>
                    <span className="font-medium text-green-600">{demoMetrics.patientRetention}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Benchmark Ranking</span>
                    <span className="font-medium text-purple-600">{demoMetrics.benchmarkRanking}</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t">
                  <div className="flex items-center text-xs text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    Dental Intel integration • Benchmarks updated daily
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Value Demonstration */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform ROI Demonstration</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                  <div className="text-sm font-medium text-gray-900">Faster Financial Reporting</div>
                  <div className="text-xs text-gray-600">From 15 days to 3 days month-end close</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">40hrs</div>
                  <div className="text-sm font-medium text-gray-900">Monthly Time Savings</div>
                  <div className="text-xs text-gray-600">Automated data entry and reconciliation</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">$180K</div>
                  <div className="text-sm font-medium text-gray-900">Annual Cost Savings</div>
                  <div className="text-xs text-gray-600">Reduced manual processes and errors</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "financial" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">NetSuite Financial Integration</h2>
              <p className="text-gray-600">Real-time financial data and automated accounting workflows</p>
            </div>
            
            {/* Financial Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Monthly Revenue"
                value={`$${demoMetrics.monthlyRevenue.toLocaleString()}`}
                change="+12%"
                trend="up"
                icon="💰"
                subtitle="NetSuite automated tracking"
              />
              <MetricsCard
                title="Operating Expenses"
                value={`$${demoMetrics.operatingExpenses.toLocaleString()}`}
                change="+5%"
                trend="up"
                icon="📊"
                subtitle="Real-time expense tracking"
              />
              <MetricsCard
                title="Net Profit Margin"
                value={`${demoMetrics.netProfitMargin}%`}
                change="+3%"
                trend="up"
                icon="📈"
                subtitle="Automated P&L calculation"
              />
              <MetricsCard
                title="Cash Flow"
                value={`$${demoMetrics.cashFlow.toLocaleString()}`}
                change="+18%"
                trend="up"
                icon="💳"
                subtitle="Real-time cash position"
              />
            </div>

            {/* Financial Dashboard */}
            <div className="bg-white rounded-lg border p-6">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">💼</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">NetSuite ERP Integration</h3>
                <p className="text-gray-600 mb-6">Real-time financial data synchronized from your NetSuite instance</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">${(demoMetrics.monthlyRevenue / 1000).toFixed(0)}K</div>
                    <div className="text-sm text-gray-600">Monthly Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{demoMetrics.netProfitMargin}%</div>
                    <div className="text-sm text-gray-600">Profit Margin</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">3 days</div>
                    <div className="text-sm text-gray-600">Month-end Close</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "workforce" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ADP Workforce Management</h2>
              <p className="text-gray-600">Automated payroll processing and workforce analytics</p>
            </div>
            
            {/* Workforce Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Total Employees"
                value={demoMetrics.totalEmployees.toString()}
                change="+2"
                trend="up"
                icon="👥"
                subtitle="Active workforce"
              />
              <MetricsCard
                title="Monthly Payroll"
                value={`$${demoMetrics.monthlyPayroll.toLocaleString()}`}
                change="+3%"
                trend="up"
                icon="💰"
                subtitle="ADP automated processing"
              />
              <MetricsCard
                title="Labor Cost Ratio"
                value={`${demoMetrics.laborCostRatio}%`}
                change="-1%"
                trend="down"
                icon="📊"
                subtitle="Percentage of revenue"
              />
              <MetricsCard
                title="Productivity Score"
                value={`${demoMetrics.productivityScore}%`}
                change="+5%"
                trend="up"
                icon="⚡"
                subtitle="Workforce efficiency"
              />
            </div>

            <div className="bg-white rounded-lg border p-6">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">👥</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">ADP Integration Active</h3>
                <p className="text-gray-600 mb-6">Payroll data is automatically synchronized from your ADP Workforce system</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{demoMetrics.totalEmployees}</div>
                    <div className="text-sm text-gray-600">Active Employees</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">${demoMetrics.monthlyPayroll.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Monthly Payroll</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{demoMetrics.laborCostRatio}%</div>
                    <div className="text-sm text-gray-600">Labor Cost Ratio</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Dental Intel Analytics</h2>
              <p className="text-gray-600">Advanced practice analytics and performance insights</p>
            </div>
            
            {/* Analytics Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Case Acceptance Rate"
                value={`${demoMetrics.caseAcceptanceRate}%`}
                change="+5%"
                trend="up"
                icon="✅"
                subtitle="Treatment plan acceptance"
              />
              <MetricsCard
                title="Production per Hour"
                value={`$${demoMetrics.productionPerHour}`}
                change="+8%"
                trend="up"
                icon="⏱️"
                subtitle="Hourly productivity"
              />
              <MetricsCard
                title="Patient Retention"
                value={`${demoMetrics.patientRetention}%`}
                change="+7%"
                trend="up"
                icon="🔄"
                subtitle="6-month retention rate"
              />
              <MetricsCard
                title="Benchmark Ranking"
                value={demoMetrics.benchmarkRanking}
                change="↑2 positions"
                trend="up"
                icon="🏆"
                subtitle="Industry comparison"
              />
            </div>

            <div className="bg-white rounded-lg border p-6">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📈</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Dental Intel Integration</h3>
                <p className="text-gray-600 mb-6">Advanced analytics and benchmarking data from Dental Intel</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{demoMetrics.productivityScore}%</div>
                    <div className="text-sm text-gray-600">Practice Efficiency</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">${demoMetrics.productionPerHour}</div>
                    <div className="text-sm text-gray-600">Avg Production/Visit</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{demoMetrics.caseAcceptanceRate}%</div>
                    <div className="text-sm text-gray-600">Case Acceptance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "appointments" && (
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">Today's Appointments</h2>
            </div>
            <div className="divide-y">
              {demoAppointments.map((appointment, index) => (
                <div key={index} className="p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm font-medium text-gray-900">{appointment.time}</div>
                    <div>
                      <div className="font-medium text-gray-900">{appointment.patient}</div>
                      <div className="text-sm text-gray-500">{appointment.treatment}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-medium text-green-600">{appointment.value}</div>
                      <div className="text-xs text-gray-500">Production value</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "patients" && (
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">Patient Portfolio</h2>
            </div>
            <div className="divide-y">
              {demoPatients.map((patient, index) => (
                <div key={index} className="p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{patient.name}</div>
                      <div className="text-sm text-gray-500">Last visit: {patient.lastVisit}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-medium text-gray-900">{patient.value}</div>
                      <div className="text-sm text-gray-500">Next: {patient.nextAppt}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      patient.status === 'Active' ? 'bg-green-100 text-green-800' :
                      patient.status === 'Treatment' ? 'bg-blue-100 text-blue-800' :
                      patient.status === 'New' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {patient.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "insights" && (
          <div className="space-y-6">
            {demoInsights.map((insight) => (
              <div key={insight.id} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        insight.impact === 'high' ? 'bg-red-100 text-red-800' :
                        insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {insight.impact.toUpperCase()} IMPACT
                      </span>
                      <span className="text-xs text-gray-500">
                        {insight.confidence}% confidence
                      </span>
                    </div>
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                    Demo
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{insight.description}</p>
                <div className="flex space-x-3">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Implement
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Demo CTA Footer */}
      <div className="bg-blue-600 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h3 className="text-2xl font-bold mb-4">Ready to see real results in your practice?</h3>
          <p className="text-blue-100 mb-6">This demo shows sample data. Start your free trial to connect your actual practice data.</p>
          <button
            onClick={onClose}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Free 30-Day Trial
          </button>
        </div>
      </div>
    </div>
  );
}
