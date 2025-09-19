import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface TreatmentPlannerProps {
  practiceId: Id<"practices">;
}

export function TreatmentPlanner({ practiceId }: TreatmentPlannerProps) {
  const [selectedPatient, setSelectedPatient] = useState<Id<"patients"> | null>(null);
  const [showNewPlan, setShowNewPlan] = useState(false);
  const [treatments, setTreatments] = useState([
    { code: "", description: "", fee: 0, insuranceCoverage: 0, priority: "recommended" }
  ]);

  const patients = useQuery(api.patients.getPatients, { practiceId, limit: 100 });
  const treatmentPlans = useQuery(api.treatments.getTreatmentPlans, { practiceId });
  const createTreatmentPlan = useMutation(api.treatments.createTreatmentPlan);
  const updateTreatmentPlanStatus = useMutation(api.treatments.updateTreatmentPlanStatus);

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;

    const validTreatments = treatments.filter(t => t.code && t.description && t.fee > 0);
    if (validTreatments.length === 0) {
      toast.error("Please add at least one treatment");
      return;
    }

    const totalAmount = validTreatments.reduce((sum, t) => sum + t.fee, 0);
    const insuranceEstimate = validTreatments.reduce((sum, t) => sum + (t.insuranceCoverage || 0), 0);

    try {
      await createTreatmentPlan({
        practiceId,
        patientId: selectedPatient,
        treatments: validTreatments,
        totalAmount,
        insuranceEstimate,
        patientPortion: totalAmount - insuranceEstimate,
      });
      
      setShowNewPlan(false);
      setSelectedPatient(null);
      setTreatments([{ code: "", description: "", fee: 0, insuranceCoverage: 0, priority: "recommended" }]);
      toast.success("Treatment plan created successfully");
    } catch (error) {
      console.error("Failed to create treatment plan:", error);
      toast.error("Failed to create treatment plan");
    }
  };

  const addTreatment = () => {
    setTreatments([...treatments, { code: "", description: "", fee: 0, insuranceCoverage: 0, priority: "recommended" }]);
  };

  const removeTreatment = (index: number) => {
    setTreatments(treatments.filter((_, i) => i !== index));
  };

  const updateTreatment = (index: number, field: string, value: any) => {
    const updated = treatments.map((t, i) => 
      i === index ? { ...t, [field]: value } : t
    );
    setTreatments(updated);
  };

  const handleStatusUpdate = async (planId: Id<"treatmentPlans">, status: string) => {
    try {
      await updateTreatmentPlanStatus({ planId, status });
      toast.success("Treatment plan status updated");
    } catch (error) {
      console.error("Failed to update treatment plan:", error);
      toast.error("Failed to update treatment plan");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted": return "bg-green-100 text-green-800 border-green-200";
      case "declined": return "bg-red-100 text-red-800 border-red-200";
      case "in-progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "completed": return "bg-purple-100 text-purple-800 border-purple-200";
      default: return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "text-red-600";
      case "recommended": return "text-blue-600";
      case "optional": return "text-gray-600";
      default: return "text-gray-600";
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

  if (patients === undefined || treatmentPlans === undefined) {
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
          <h2 className="text-2xl font-bold text-gray-900">Treatment Plans</h2>
          <p className="text-gray-600">Create and manage patient treatment plans</p>
        </div>
        <button
          onClick={() => setShowNewPlan(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          + New Treatment Plan
        </button>
      </div>

      {/* Treatment Plans List */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 font-medium text-gray-900">Patient</th>
                <th className="text-left p-4 font-medium text-gray-900">Treatments</th>
                <th className="text-left p-4 font-medium text-gray-900">Total Amount</th>
                <th className="text-left p-4 font-medium text-gray-900">Insurance Est.</th>
                <th className="text-left p-4 font-medium text-gray-900">Patient Portion</th>
                <th className="text-left p-4 font-medium text-gray-900">Status</th>
                <th className="text-left p-4 font-medium text-gray-900">Date</th>
                <th className="text-left p-4 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {treatmentPlans.map((plan) => {
                const patient = patients.find(p => p._id === plan.patientId);
                return (
                  <tr key={plan._id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="font-medium text-gray-900">
                        {patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient'}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        {plan.treatments.slice(0, 2).map((treatment, index) => (
                          <div key={index} className="text-sm">
                            <span className="font-medium">{treatment.code}</span> - {treatment.description}
                            <span className={`ml-2 text-xs ${getPriorityColor(treatment.priority)}`}>
                              ({treatment.priority})
                            </span>
                          </div>
                        ))}
                        {plan.treatments.length > 2 && (
                          <div className="text-xs text-gray-500">
                            +{plan.treatments.length - 2} more treatments
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-900">
                        {formatCurrency(plan.totalAmount)}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">
                        {plan.insuranceEstimate ? formatCurrency(plan.insuranceEstimate) : 'N/A'}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-900">
                        {formatCurrency(plan.patientPortion)}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(plan.status)}`}>
                        {plan.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">{formatDate(plan.presentedDate)}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        {plan.status === "presented" && (
                          <>
                            <button
                              onClick={() => handleStatusUpdate(plan._id, "accepted")}
                              className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition-colors"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(plan._id, "declined")}
                              className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition-colors"
                            >
                              Decline
                            </button>
                          </>
                        )}
                        {plan.status === "accepted" && (
                          <button
                            onClick={() => handleStatusUpdate(plan._id, "in-progress")}
                            className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition-colors"
                          >
                            Start Treatment
                          </button>
                        )}
                        {plan.status === "in-progress" && (
                          <button
                            onClick={() => handleStatusUpdate(plan._id, "completed")}
                            className="text-xs bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-700 transition-colors"
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {treatmentPlans.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <div className="text-4xl mb-4">📋</div>
              <p>No treatment plans found</p>
              <p className="text-sm mt-1">Create your first treatment plan to get started</p>
            </div>
          )}
        </div>
      </div>

      {/* New Treatment Plan Modal */}
      {showNewPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">New Treatment Plan</h3>
            <form onSubmit={handleCreatePlan} className="space-y-6">
              {/* Patient Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient *</label>
                <select 
                  value={selectedPatient || ""} 
                  onChange={(e) => setSelectedPatient(e.target.value as Id<"patients">)}
                  required 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Select a patient</option>
                  {patients.map((patient) => (
                    <option key={patient._id} value={patient._id}>
                      {patient.firstName} {patient.lastName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Treatments */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-gray-700">Treatments *</label>
                  <button
                    type="button"
                    onClick={addTreatment}
                    className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                  >
                    + Add Treatment
                  </button>
                </div>
                
                <div className="space-y-4">
                  {treatments.map((treatment, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-gray-900">Treatment {index + 1}</h4>
                        {treatments.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeTreatment(index)}
                            className="text-red-600 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Code</label>
                          <input
                            type="text"
                            value={treatment.code}
                            onChange={(e) => updateTreatment(index, 'code', e.target.value)}
                            placeholder="D1110"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                          <select
                            value={treatment.priority}
                            onChange={(e) => updateTreatment(index, 'priority', e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          >
                            <option value="urgent">Urgent</option>
                            <option value="recommended">Recommended</option>
                            <option value="optional">Optional</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <input
                          type="text"
                          value={treatment.description}
                          onChange={(e) => updateTreatment(index, 'description', e.target.value)}
                          placeholder="Adult prophylaxis - cleaning"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Fee</label>
                          <input
                            type="number"
                            step="0.01"
                            value={treatment.fee}
                            onChange={(e) => updateTreatment(index, 'fee', parseFloat(e.target.value) || 0)}
                            placeholder="150.00"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Insurance Coverage (Est.)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={treatment.insuranceCoverage}
                            onChange={(e) => updateTreatment(index, 'insuranceCoverage', parseFloat(e.target.value) || 0)}
                            placeholder="120.00"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Plan Summary</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600">Total Amount</div>
                    <div className="font-semibold text-gray-900">
                      {formatCurrency(treatments.reduce((sum, t) => sum + (t.fee || 0), 0))}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-600">Insurance Estimate</div>
                    <div className="font-semibold text-blue-600">
                      {formatCurrency(treatments.reduce((sum, t) => sum + (t.insuranceCoverage || 0), 0))}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-600">Patient Portion</div>
                    <div className="font-semibold text-green-600">
                      {formatCurrency(
                        treatments.reduce((sum, t) => sum + (t.fee || 0), 0) - 
                        treatments.reduce((sum, t) => sum + (t.insuranceCoverage || 0), 0)
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Create Treatment Plan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewPlan(false);
                    setSelectedPatient(null);
                    setTreatments([{ code: "", description: "", fee: 0, insuranceCoverage: 0, priority: "recommended" }]);
                  }}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
