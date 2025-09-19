import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

interface FinancialDashboardProps {
  practiceId: Id<"practices">;
}

export function FinancialDashboard({ practiceId }: FinancialDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("30");
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());

  const financialSummary = useQuery(api.reports.getFinancialSummary, { 
    practiceId,
    days: parseInt(selectedPeriod)
  });

  const monthlyTrends = useQuery(api.reports.getMonthlyTrends, { 
    practiceId,
    year: parseInt(selectedYear)
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  if (financialSummary === undefined || monthlyTrends === undefined) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">NetSuite Financial Integration</h2>
          <p className="text-gray-600">Real-time financial data synchronized from NetSuite ERP</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-green-700">NetSuite Connected</span>
          </div>
          <span className="text-sm text-gray-500">Last sync: 2 minutes ago</span>
        </div>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Production</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(financialSummary.totalProduction)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className={`text-sm font-medium ${
              financialSummary.productionChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatPercentage(financialSummary.productionChange)}
            </span>
            <span className="text-sm text-gray-500 ml-2">vs previous period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Collections</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(financialSummary.totalCollections)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💵</span>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className={`text-sm font-medium ${
              financialSummary.collectionsChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatPercentage(financialSummary.collectionsChange)}
            </span>
            <span className="text-sm text-gray-500 ml-2">vs previous period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Collection Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {financialSummary.collectionRate.toFixed(1)}%
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full" 
                style={{ width: `${Math.min(financialSummary.collectionRate, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Outstanding AR</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(financialSummary.outstandingAR)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⏰</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-gray-500">
              Avg collection time: {financialSummary.avgCollectionDays} days
            </span>
          </div>
        </div>
      </div>

      {/* Monthly Trends Chart */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Monthly Trends</h3>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
        </div>
        
        <div className="space-y-4">
          {monthlyTrends.map((month, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-20 text-sm font-medium text-gray-600">
                {month.month}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Production</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(month.production)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ 
                      width: `${(month.production / Math.max(...monthlyTrends.map(m => m.production))) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Collections</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(month.collections)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ 
                      width: `${(month.collections / Math.max(...monthlyTrends.map(m => m.collections))) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production by Treatment Type */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Production by Treatment Type</h3>
          <div className="space-y-3">
            {financialSummary.productionByTreatment.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-900">{item.treatmentType}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {formatCurrency(item.amount)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {((item.amount / financialSummary.totalProduction) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insurance vs Cash */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Sources</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">Insurance Payments</span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(financialSummary.insurancePayments)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-600 h-3 rounded-full" 
                style={{ 
                  width: `${(financialSummary.insurancePayments / financialSummary.totalCollections) * 100}%` 
                }}
              ></div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">Patient Payments</span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(financialSummary.patientPayments)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-green-600 h-3 rounded-full" 
                style={{ 
                  width: `${(financialSummary.patientPayments / financialSummary.totalCollections) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Action Items</h3>
        <div className="space-y-3">
          {financialSummary.outstandingAR > 50000 && (
            <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
              <span className="text-red-600 text-lg">⚠️</span>
              <div>
                <p className="text-sm font-medium text-red-800">High Outstanding AR</p>
                <p className="text-sm text-red-600">
                  You have {formatCurrency(financialSummary.outstandingAR)} in outstanding receivables. 
                  Consider following up on overdue accounts.
                </p>
              </div>
            </div>
          )}
          
          {financialSummary.collectionRate < 85 && (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
              <span className="text-yellow-600 text-lg">💡</span>
              <div>
                <p className="text-sm font-medium text-yellow-800">Low Collection Rate</p>
                <p className="text-sm text-yellow-600">
                  Your collection rate is {financialSummary.collectionRate.toFixed(1)}%. 
                  Consider improving payment collection processes.
                </p>
              </div>
            </div>
          )}
          
          {financialSummary.productionChange < -10 && (
            <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
              <span className="text-orange-600 text-lg">📉</span>
              <div>
                <p className="text-sm font-medium text-orange-800">Declining Production</p>
                <p className="text-sm text-orange-600">
                  Production is down {Math.abs(financialSummary.productionChange).toFixed(1)}% 
                  from the previous period. Review scheduling and treatment acceptance rates.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
