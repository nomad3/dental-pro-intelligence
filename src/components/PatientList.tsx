import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface PatientListProps {
  practiceId: Id<"practices">;
}

export function PatientList({ practiceId }: PatientListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Id<"patients"> | null>(null);

  const patients = useQuery(api.patients.getPatients, { 
    practiceId, 
    search: searchTerm || undefined,
    limit: 50 
  });

  const patientDetails = useQuery(
    api.patients.getPatientDetails,
    selectedPatient ? { patientId: selectedPatient } : "skip"
  );

  const createPatient = useMutation(api.patients.createPatient);

  const handleCreatePatient = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    try {
      await createPatient({
        practiceId,
        firstName: formData.get('firstName') as string,
        lastName: formData.get('lastName') as string,
        email: formData.get('email') as string || undefined,
        phone: formData.get('phone') as string || undefined,
        dateOfBirth: formData.get('dateOfBirth') as string || undefined,
        address: formData.get('address') as string || undefined,
        insuranceProvider: formData.get('insuranceProvider') as string || undefined,
        insurancePolicyNumber: formData.get('insurancePolicyNumber') as string || undefined,
        acquisitionSource: formData.get('acquisitionSource') as string || undefined,
      });
      
      setShowNewPatient(false);
      toast.success("Patient created successfully");
    } catch (error) {
      console.error("Failed to create patient:", error);
      toast.error("Failed to create patient");
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not provided";
    return new Date(dateString).toLocaleDateString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (patients === undefined) {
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
          <h2 className="text-2xl font-bold text-gray-900">Patient Management</h2>
          <p className="text-gray-600">Manage your patient database</p>
        </div>
        <button
          onClick={() => setShowNewPatient(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          + New Patient
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg border">
        <input
          type="text"
          placeholder="Search patients by name, phone, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border overflow-hidden">
            <div className="px-6 py-4 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-900">
                Patients ({patients.length})
              </h3>
            </div>
            <div className="divide-y max-h-96 overflow-y-auto">
              {patients.map((patient) => (
                <div
                  key={patient._id}
                  onClick={() => setSelectedPatient(patient._id)}
                  className={`p-6 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedPatient === patient._id ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">
                        {patient.firstName} {patient.lastName}
                      </h4>
                      <div className="mt-1 space-y-1">
                        {patient.phone && (
                          <p className="text-sm text-gray-600">📞 {patient.phone}</p>
                        )}
                        {patient.email && (
                          <p className="text-sm text-gray-600">✉️ {patient.email}</p>
                        )}
                        {patient.insuranceProvider && (
                          <p className="text-sm text-gray-600">🏥 {patient.insuranceProvider}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">
                        {formatCurrency(patient.totalLifetimeValue)}
                      </div>
                      <div className="text-xs text-gray-500">Lifetime Value</div>
                      {patient.lastVisit && (
                        <div className="text-xs text-gray-500 mt-1">
                          Last: {formatDate(new Date(patient.lastVisit).toISOString().split('T')[0])}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {patients.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                  <div className="text-4xl mb-4">👥</div>
                  <p>No patients found</p>
                  <p className="text-sm mt-1">Add your first patient to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Patient Details */}
        <div className="lg:col-span-1">
          {selectedPatient && patientDetails ? (
            <div className="bg-white rounded-lg border p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Name</label>
                    <p className="text-gray-900">
                      {patientDetails.patient.firstName} {patientDetails.patient.lastName}
                    </p>
                  </div>
                  
                  {patientDetails.patient.dateOfBirth && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                      <p className="text-gray-900">{formatDate(patientDetails.patient.dateOfBirth)}</p>
                    </div>
                  )}
                  
                  {patientDetails.patient.phone && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Phone</label>
                      <p className="text-gray-900">{patientDetails.patient.phone}</p>
                    </div>
                  )}
                  
                  {patientDetails.patient.email && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-900">{patientDetails.patient.email}</p>
                    </div>
                  )}
                  
                  {patientDetails.patient.address && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Address</label>
                      <p className="text-gray-900">{patientDetails.patient.address}</p>
                    </div>
                  )}
                  
                  {patientDetails.patient.insuranceProvider && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Insurance</label>
                      <p className="text-gray-900">{patientDetails.patient.insuranceProvider}</p>
                      {patientDetails.patient.insurancePolicyNumber && (
                        <p className="text-sm text-gray-600">Policy: {patientDetails.patient.insurancePolicyNumber}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Appointments */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Recent Appointments</h4>
                <div className="space-y-2">
                  {patientDetails.appointments.slice(0, 3).map((appointment) => (
                    <div key={appointment._id} className="text-sm p-3 bg-gray-50 rounded-lg">
                      <div className="font-medium">{appointment.treatmentType}</div>
                      <div className="text-gray-600">
                        {new Date(appointment.appointmentDate).toLocaleDateString()}
                      </div>
                      <div className={`text-xs mt-1 ${
                        appointment.status === 'completed' ? 'text-green-600' :
                        appointment.status === 'cancelled' ? 'text-red-600' :
                        'text-blue-600'
                      }`}>
                        {appointment.status.toUpperCase()}
                      </div>
                    </div>
                  ))}
                  
                  {patientDetails.appointments.length === 0 && (
                    <p className="text-sm text-gray-500">No appointments yet</p>
                  )}
                </div>
              </div>

              {/* Treatment Plans */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Treatment Plans</h4>
                <div className="space-y-2">
                  {patientDetails.treatmentPlans.slice(0, 2).map((plan) => (
                    <div key={plan._id} className="text-sm p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between">
                        <span className="font-medium">{formatCurrency(plan.totalAmount)}</span>
                        <span className={`text-xs ${
                          plan.status === 'accepted' ? 'text-green-600' :
                          plan.status === 'declined' ? 'text-red-600' :
                          'text-yellow-600'
                        }`}>
                          {plan.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-gray-600 mt-1">
                        {plan.treatments.length} treatment{plan.treatments.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  ))}
                  
                  {patientDetails.treatmentPlans.length === 0 && (
                    <p className="text-sm text-gray-500">No treatment plans</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border p-6 text-center text-gray-500">
              <div className="text-4xl mb-4">👤</div>
              <p>Select a patient to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* New Patient Modal */}
      {showNewPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">New Patient</h3>
            <form onSubmit={handleCreatePatient} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                  <input 
                    name="firstName" 
                    required 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                  <input 
                    name="lastName" 
                    required 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input 
                    name="phone" 
                    type="tel"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    name="email" 
                    type="email"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input 
                  name="dateOfBirth" 
                  type="date"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea 
                  name="address" 
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Insurance Provider</label>
                  <input 
                    name="insuranceProvider" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Policy Number</label>
                  <input 
                    name="insurancePolicyNumber" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">How did they find us?</label>
                <select name="acquisitionSource" className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option value="">Select source</option>
                  <option value="referral">Referral</option>
                  <option value="google">Google Search</option>
                  <option value="social-media">Social Media</option>
                  <option value="insurance">Insurance Directory</option>
                  <option value="walk-in">Walk-in</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Create Patient
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewPatient(false)}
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
