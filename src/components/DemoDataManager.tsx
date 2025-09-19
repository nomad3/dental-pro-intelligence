import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface DemoDataManagerProps {
  practiceId: Id<"practices">;
}

export function DemoDataManager({ practiceId }: DemoDataManagerProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const createDemoData = useMutation(api.demoData.createDemoData);
  const clearDemoData = useMutation(api.demoData.clearDemoData);

  const handleCreateDemoData = async () => {
    setIsCreating(true);
    try {
      await createDemoData({ practiceId });
      toast.success("Demo data created successfully! Refresh the page to see the data.");
    } catch (error) {
      console.error("Failed to create demo data:", error);
      toast.error("Failed to create demo data");
    } finally {
      setIsCreating(false);
    }
  };

  const handleClearDemoData = async () => {
    if (!confirm("Are you sure you want to clear all demo data? This action cannot be undone.")) {
      return;
    }

    setIsClearing(true);
    try {
      await clearDemoData({ practiceId });
      toast.success("Demo data cleared successfully! Refresh the page to see the changes.");
    } catch (error) {
      console.error("Failed to clear demo data:", error);
      toast.error("Failed to clear demo data");
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Demo Data Management</h3>
          <p className="text-sm text-gray-600 mt-1">
            Populate your practice with realistic demo data for testing and demonstrations
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">What's included in demo data:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• 6 realistic patients with complete profiles</li>
            <li>• Today's appointment schedule with various statuses</li>
            <li>• Treatment plans (accepted, pending, declined)</li>
            <li>• Insurance claims with different statuses</li>
            <li>• Patient communications and marketing campaigns</li>
            <li>• 30 days of practice metrics and analytics</li>
            <li>• AI insights and recommendations</li>
          </ul>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={handleCreateDemoData}
            disabled={isCreating}
            className="flex-1 bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCreating ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Creating Demo Data...</span>
              </div>
            ) : (
              "Create Demo Data"
            )}
          </button>

          <button
            onClick={handleClearDemoData}
            disabled={isClearing}
            className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isClearing ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Clearing Data...</span>
              </div>
            ) : (
              "Clear Demo Data"
            )}
          </button>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <span className="text-yellow-600 text-lg">⚠️</span>
            <div>
              <h4 className="font-medium text-yellow-900">Important Notes:</h4>
              <ul className="text-sm text-yellow-800 mt-1 space-y-1">
                <li>• Demo data is for demonstration purposes only</li>
                <li>• All patient information is fictional</li>
                <li>• Refresh the page after creating/clearing data to see changes</li>
                <li>• Clearing data will remove ALL practice data, not just demo data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
