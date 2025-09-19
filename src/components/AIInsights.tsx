import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id, Doc } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface AIInsightsProps {
  practiceId: Id<"practices">;
  insights: Doc<"aiInsights">[];
  onGenerateInsights: () => void;
}

export function AIInsights({ practiceId, insights, onGenerateInsights }: AIInsightsProps) {
  const [selectedInsight, setSelectedInsight] = useState<Doc<"aiInsights"> | null>(null);
  const updateInsightStatus = useMutation(api.analytics.updateInsightStatus);

  const handleStatusUpdate = async (insightId: Id<"aiInsights">, status: string) => {
    try {
      await updateInsightStatus({ insightId, status });
      toast.success("Insight status updated");
    } catch (error) {
      console.error("Failed to update insight:", error);
      toast.error("Failed to update insight");
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "bg-red-100 text-red-800 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "scheduling": return "📅";
      case "marketing": return "📢";
      case "financial": return "💰";
      case "operational": return "⚙️";
      default: return "💡";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Insights</h2>
          <p className="text-gray-600">AI-powered recommendations to grow your practice</p>
        </div>
        <button
          onClick={onGenerateInsights}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <span>🤖</span>
          <span>Generate New Insights</span>
        </button>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Insights List */}
        <div className="space-y-4">
          {insights.map((insight) => (
            <div
              key={insight._id}
              onClick={() => setSelectedInsight(insight)}
              className={`bg-white rounded-lg border p-6 cursor-pointer hover:shadow-md transition-all ${
                selectedInsight?._id === insight._id ? 'ring-2 ring-blue-500 shadow-md' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getTypeIcon(insight.type)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getImpactColor(insight.impact)}`}>
                        {insight.impact.toUpperCase()} IMPACT
                      </span>
                      <span className="text-xs text-gray-500">
                        {insight.confidence}% confidence
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">
                    +{formatCurrency(insight.metrics.projectedValue - insight.metrics.currentValue)}
                  </div>
                  <div className="text-xs text-gray-500">Potential Impact</div>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {insight.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  Generated {formatDate(insight.generatedAt)}
                </span>
                <div className="flex space-x-2">
                  {insight.status === "new" && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStatusUpdate(insight._id, "implemented");
                        }}
                        className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition-colors"
                      >
                        Implement
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStatusUpdate(insight._id, "dismissed");
                        }}
                        className="text-xs bg-gray-600 text-white px-2 py-1 rounded hover:bg-gray-700 transition-colors"
                      >
                        Dismiss
                      </button>
                    </>
                  )}
                  {insight.status === "viewed" && (
                    <span className="text-xs text-blue-600 font-medium">VIEWED</span>
                  )}
                  {insight.status === "implemented" && (
                    <span className="text-xs text-green-600 font-medium">✓ IMPLEMENTED</span>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {insights.length === 0 && (
            <div className="bg-white rounded-lg border p-8 text-center">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No AI Insights Yet</h3>
              <p className="text-gray-600 mb-4">
                Generate AI-powered insights to discover opportunities to grow your practice.
              </p>
              <button
                onClick={onGenerateInsights}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Generate Your First Insights
              </button>
            </div>
          )}
        </div>

        {/* Insight Details */}
        <div className="lg:sticky lg:top-6">
          {selectedInsight ? (
            <div className="bg-white rounded-lg border p-6 space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{getTypeIcon(selectedInsight.type)}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{selectedInsight.title}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getImpactColor(selectedInsight.impact)}`}>
                        {selectedInsight.impact.toUpperCase()} IMPACT
                      </span>
                      <span className="text-xs text-gray-500">
                        {selectedInsight.confidence}% confidence
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed">
                  {selectedInsight.description}
                </p>
              </div>

              {/* Metrics */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Projected Impact</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Current Value</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {formatCurrency(selectedInsight.metrics.currentValue)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Projected Value</div>
                    <div className="text-lg font-semibold text-green-600">
                      {formatCurrency(selectedInsight.metrics.projectedValue)}
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <div className="text-sm text-gray-600">Potential Improvement</div>
                  <div className="text-xl font-bold text-green-600">
                    +{formatCurrency(selectedInsight.metrics.projectedValue - selectedInsight.metrics.currentValue)}
                    <span className="text-sm font-normal text-gray-600 ml-2">
                      ({selectedInsight.metrics.improvementPercentage}% increase)
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Items */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Recommended Actions</h4>
                <div className="space-y-2">
                  {selectedInsight.actionItems.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 text-sm flex-1">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3 pt-4 border-t">
                {selectedInsight.status === "new" && (
                  <>
                    <button
                      onClick={() => handleStatusUpdate(selectedInsight._id, "implemented")}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      Mark as Implemented
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedInsight._id, "dismissed")}
                      className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      Dismiss
                    </button>
                  </>
                )}
                {selectedInsight.status === "implemented" && (
                  <div className="flex-1 bg-green-100 text-green-800 py-2 px-4 rounded-lg font-medium text-center">
                    ✓ Implemented
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border p-6 text-center text-gray-500">
              <div className="text-4xl mb-4">💡</div>
              <p>Select an insight to view details and recommendations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
