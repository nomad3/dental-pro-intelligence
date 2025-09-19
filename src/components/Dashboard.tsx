import { useState } from "react";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SignOutButton } from "../SignOutButton";
import { MetricsCard } from "./MetricsCard";
import { AIInsights } from "./AIInsights";
import { AppointmentCalendar } from "./AppointmentCalendar";
import { PatientList } from "./PatientList";
import { InsuranceTracker } from "./InsuranceTracker";
import { TreatmentPlanner } from "./TreatmentPlanner";
import { FinancialDashboard } from "./FinancialDashboard";
import { CommunicationCenter, IntegrationManager } from "./CommunicationCenter";
import { DemoDataManager } from "./DemoDataManager";
import { Doc } from "../../convex/_generated/dataModel";

interface DashboardProps {
  practice: Doc<"practices">;
}

export function Dashboard({ practice }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  
  const metrics = useQuery(api.analytics.getDashboardMetrics, { 
    practiceId: practice._id 
  });
  
  const insights = useQuery(api.analytics.getAIInsights, { 
    practiceId: practice._id 
  });

  const generateInsights = useAction(api.analytics.generateAIInsights);

  const handleGenerateInsights = async () => {
    try {
      await generateInsights({ practiceId: practice._id });
    } catch (error) {
      console.error("Failed to generate insights:", error);
    }
  };

  if (metrics === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const tabs = [
    { id: "overview", name: "Executive Dashboard", icon: "📊" },
    { id: "financial", name: "NetSuite Financial", icon: "💼" },
    { id: "payroll", name: "ADP Payroll", icon: "👥" },
    { id: "analytics", name: "Dental Intel", icon: "📈" },
    { id: "appointments", name: "Appointments", icon: "📅" },
    { id: "patients", name: "Patients", icon: "🦷" },
    { id: "treatments", name: "Treatment Plans", icon: "📋" },
    { id: "insurance", name: "Insurance", icon: "🏥" },
    { id: "integrations", name: "Integrations", icon: "🔗" },
    { id: "insights", name: "AI Insights", icon: "🤖" },
    { id: "demo", name: "Demo Data", icon: "🎭" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">DP</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{practice.name}</h1>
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
                <span className="text-sm font-medium text-green-700">Live Data</span>
              </div>
              <SignOutButton />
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
                      <div className="text-2xl font-bold">${metrics.todayMetrics.totalProduction.toLocaleString()}</div>
                      <div className="text-sm text-blue-200">Today's Production</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">94.2%</div>
                      <div className="text-sm text-blue-200">Practice Efficiency</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">$485K</div>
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

            {/* Key Performance Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="NetSuite Revenue"
                value={`$${metrics.todayMetrics.totalProduction.toLocaleString()}`}
                change="+12%"
                trend="up"
                icon="💼"
                subtitle="Automated GL entries"
              />
              <MetricsCard
                title="ADP Payroll Cost"
                value="$24,580"
                change="+3%"
                trend="up"
                icon="👥"
                subtitle="Real-time labor costs"
              />
              <MetricsCard
                title="Production per Visit"
                value={`$${metrics.todayMetrics.productionPerVisit || 0}`}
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

            {/* AI-Powered Business Intelligence */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">AI-Powered Business Intelligence</h2>
                  <p className="text-sm text-gray-600">Predictive insights combining financial, operational, and clinical data</p>
                </div>
                <button
                  onClick={handleGenerateInsights}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Generate New Insights
                </button>
              </div>
              {insights && insights.length > 0 ? (
                <div className="space-y-4">
                  {insights.slice(0, 3).map((insight) => (
                    <div key={insight._id} className="border-l-4 border-blue-500 pl-4 py-2">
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
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                          AI GENERATED
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🤖</div>
                  <p className="text-gray-500">AI insights ready to generate. Click above to analyze your practice data!</p>
                </div>
              )}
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
                    <span className="font-medium text-green-600">$485,230</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Operating Expenses</span>
                    <span className="font-medium text-red-600">$312,450</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Net Profit Margin</span>
                    <span className="font-medium text-blue-600">35.6%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cash Flow</span>
                    <span className="font-medium text-green-600">+$172,780</span>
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
                    <span className="font-medium">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly Payroll</span>
                    <span className="font-medium">$98,450</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Labor Cost %</span>
                    <span className="font-medium text-orange-600">20.3%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Productivity Score</span>
                    <span className="font-medium text-green-600">94.2%</span>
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
                    <span className="font-medium text-green-600">78%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Production per Hour</span>
                    <span className="font-medium text-blue-600">$485</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Patient Retention</span>
                    <span className="font-medium text-green-600">92%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Benchmark Ranking</span>
                    <span className="font-medium text-purple-600">Top 10%</span>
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
            <FinancialDashboard practiceId={practice._id} />
          </div>
        )}

        {activeTab === "payroll" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ADP Payroll Management</h2>
              <p className="text-gray-600">Automated payroll processing and workforce analytics</p>
            </div>
            <div className="bg-white rounded-lg border p-6">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">👥</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">ADP Integration Active</h3>
                <p className="text-gray-600 mb-6">Payroll data is automatically synchronized from your ADP Workforce system</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">24</div>
                    <div className="text-sm text-gray-600">Active Employees</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$98,450</div>
                    <div className="text-sm text-gray-600">Monthly Payroll</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">20.3%</div>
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
            <div className="bg-white rounded-lg border p-6">
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📈</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Dental Intel Integration</h3>
                <p className="text-gray-600 mb-6">Advanced analytics and benchmarking data from Dental Intel</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">94.2%</div>
                    <div className="text-sm text-gray-600">Practice Efficiency</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">$485</div>
                    <div className="text-sm text-gray-600">Avg Production/Visit</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">78%</div>
                    <div className="text-sm text-gray-600">Case Acceptance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "appointments" && (
          <AppointmentCalendar practiceId={practice._id} />
        )}

        {activeTab === "patients" && (
          <PatientList practiceId={practice._id} />
        )}

        {activeTab === "treatments" && (
          <TreatmentPlanner practiceId={practice._id} />
        )}

        {activeTab === "insurance" && (
          <InsuranceTracker practiceId={practice._id} />
        )}

        {activeTab === "integrations" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">System Integrations</h2>
              <p className="text-gray-600">Manage connections to NetSuite, ADP, Dental Intel, and local systems</p>
            </div>
            <IntegrationManager practiceId={practice._id} />
          </div>
        )}

        {activeTab === "insights" && (
          <AIInsights 
            practiceId={practice._id} 
            insights={insights || []}
            onGenerateInsights={handleGenerateInsights}
          />
        )}

        {activeTab === "demo" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Demo Data Management</h2>
              <p className="text-gray-600">Populate your practice with realistic demo data for testing integrations</p>
            </div>
            <DemoDataManager practiceId={practice._id} />
          </div>
        )}
      </main>
    </div>
  );
}
