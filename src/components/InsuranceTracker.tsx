import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface InsuranceTrackerProps {
  practiceId: Id<"practices">;
}

export function InsuranceTracker({ practiceId }: InsuranceTrackerProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [showNewClaim, setShowNewClaim] = useState(false);

  const claims = useQuery(api.insurance.getClaims, { practiceId });
  const patients = useQuery(api.patients.getPatients, { practiceId, limit: 100 });
  const createClaim = useMutation(api.insurance.createClaim);
  const updateClaimStatus = useMutation(api.insurance.updateClaimStatus);

  const handleCreateClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    try {
      await createClaim({
        practiceId,
        patientId: formData.get('patientId') as Id<"patients">,
        claimNumber: formData.get('claimNumber') as string,
        insuranceProvider: formData.get('insuranceProvider') as string,
        serviceDate: new Date(formData.get('serviceDate') as string).getTime(),
        claimedAmount: parseFloat(formData.get('claimedAmount') as string),
        treatments: [
          {
            code: formData.get('treatmentCode') as string,
            description: formData.get('treatmentDescription') as string,
            amount: parseFloat(formData.get('claimedAmount') as string),
          }
        ],
      });
      
      setShowNewClaim(false);
      toast.success("Insurance claim created successfully");
    } catch (error) {
      console.error("Failed to create claim:", error);
      toast.error("Failed to create claim");
    }
  };

  const handleStatusUpdate = async (claimId: Id<"insuranceClaims">, status: string) => {
    try {
      await updateClaimStatus({ claimId, status });
      toast.success("Claim status updated");
    } catch (error) {
      console.error("Failed to update claim:", error);
      toast.error("Failed to update claim");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800 border-green-200";
      case "denied": return "bg-red-100 text-red-800 border-red-200";
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "appealed": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAgingColor = (days: number) => {
    if (days > 90) return "text-red-600";
    if (days > 60) return "text-orange-600";
    if (days > 30) return "text-yellow-600";
    return "text-green-600";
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

  const filteredClaims = claims?.filter(claim => 
    selectedStatus === "all" || claim.status === selectedStatus
  ) || [];

  const totalPending = claims?.filter(c => c.status === "pending").reduce((sum, c) => sum + c.claimedAmount, 0) || 0;
  const totalPaid = claims?.filter(c => c.status === "paid").reduce((sum, c) => sum + (c.paidAmount || 0), 0) || 0;
  const agingClaims = claims?.filter(c => c.agingDays > 30).length || 0;

  if (claims === undefined || patients === undefined) {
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
          <h2 className="text-2xl font-bold text-gray-900">Insurance Claims</h2>
          <p className="text-gray-600">Track and manage insurance claims</p>
        </div>
        <button
          onClick={() => setShowNewClaim(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          + New Claim
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalPending)}</div>
          <div className="text-sm text-gray-600">Pending Claims</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</div>
          <div className="text-sm text-gray-600">Paid This Month</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-orange-600">{agingClaims}</div>
          <div className="text-sm text-gray-600">Aging Claims (30+ days)</div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="text-2xl font-bold text-gray-900">{claims.length}</div>
          <div className="text-sm text-gray-600">Total Claims</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border">
        <div className="flex space-x-4">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="all">All Claims</option>
            <option value="submitted">Submitted</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="denied">Denied</option>
            <option value="appealed">Appealed</option>
          </select>
        </div>
      </div>

      {/* Claims Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 font-medium text-gray-900">Claim #</th>
                <th className="text-left p-4 font-medium text-gray-900">Patient</th>
                <th className="text-left p-4 font-medium text-gray-900">Insurance</th>
                <th className="text-left p-4 font-medium text-gray-900">Service Date</th>
                <th className="text-left p-4 font-medium text-gray-900">Amount</th>
                <th className="text-left p-4 font-medium text-gray-900">Status</th>
                <th className="text-left p-4 font-medium text-gray-900">Aging</th>
                <th className="text-left p-4 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredClaims.map((claim) => (
                <tr key={claim._id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{claim.claimNumber}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">Patient #{claim.patientId.slice(-6)}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">{claim.insuranceProvider}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">{formatDate(claim.serviceDate)}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">{formatCurrency(claim.claimedAmount)}</div>
                    {claim.paidAmount && (
                      <div className="text-sm text-green-600">
                        Paid: {formatCurrency(claim.paidAmount)}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(claim.status)}`}>
                      {claim.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`font-medium ${getAgingColor(claim.agingDays)}`}>
                      {claim.agingDays} days
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      {claim.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(claim._id, "paid")}
                            className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition-colors"
                          >
                            Mark Paid
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(claim._id, "denied")}
                            className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition-colors"
                          >
                            Mark Denied
                          </button>
                        </>
                      )}
                      {claim.status === "denied" && (
                        <button
                          onClick={() => handleStatusUpdate(claim._id, "appealed")}
                          className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition-colors"
                        >
                          Appeal
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredClaims.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <div className="text-4xl mb-4">🏥</div>
              <p>No insurance claims found</p>
              <p className="text-sm mt-1">Create your first claim to get started</p>
            </div>
          )}
        </div>
      </div>

      {/* New Claim Modal */}
      {showNewClaim && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <h3 className="text-lg font-semibold mb-4">New Insurance Claim</h3>
            <form onSubmit={handleCreateClaim} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Patient *</label>
                  <select name="patientId" required className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option value="">Select a patient</option>
                    {patients.map((patient) => (
                      <option key={patient._id} value={patient._id}>
                        {patient.firstName} {patient.lastName}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Claim Number *</label>
                  <input 
                    name="claimNumber" 
                    required 
                    placeholder="CLM-2024-001"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Insurance Provider *</label>
                  <input 
                    name="insuranceProvider" 
                    required 
                    placeholder="Blue Cross Blue Shield"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Date *</label>
                  <input 
                    name="serviceDate" 
                    type="date"
                    required 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Code *</label>
                  <input 
                    name="treatmentCode" 
                    required 
                    placeholder="D1110"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Claimed Amount *</label>
                  <input 
                    name="claimedAmount" 
                    type="number"
                    step="0.01"
                    required 
                    placeholder="150.00"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Description *</label>
                <input 
                  name="treatmentDescription" 
                  required 
                  placeholder="Adult prophylaxis - cleaning"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Create Claim
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewClaim(false)}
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
