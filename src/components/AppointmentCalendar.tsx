import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface AppointmentCalendarProps {
  practiceId: Id<"practices">;
}

export function AppointmentCalendar({ practiceId }: AppointmentCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showNewAppointment, setShowNewAppointment] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  
  // Get start and end of selected day
  const startOfDay = new Date(selectedDate);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(selectedDate);
  endOfDay.setHours(23, 59, 59, 999);

  const appointments = useQuery(api.appointments.getAppointments, {
    practiceId,
    startDate: startOfDay.getTime(),
    endDate: endOfDay.getTime(),
  });

  const patients = useQuery(api.patients.getPatients, { practiceId, limit: 100 });
  const updateAppointmentStatus = useMutation(api.appointments.updateAppointmentStatus);
  const createAppointment = useMutation(api.appointments.createAppointment);

  const handleStatusUpdate = async (appointmentId: Id<"appointments">, status: string) => {
    try {
      await updateAppointmentStatus({ appointmentId, status });
      toast.success("Appointment status updated");
    } catch (error) {
      console.error("Failed to update appointment:", error);
      toast.error("Failed to update appointment");
    }
  };

  const handleCreateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    const [hours, minutes] = selectedTimeSlot.split(':');
    const appointmentDate = new Date(selectedDate);
    appointmentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    try {
      await createAppointment({
        practiceId,
        patientId: formData.get('patientId') as Id<"patients">,
        appointmentDate: appointmentDate.getTime(),
        duration: parseInt(formData.get('duration') as string),
        treatmentType: formData.get('treatmentType') as string,
        notes: formData.get('notes') as string || undefined,
      });
      
      setShowNewAppointment(false);
      setSelectedTimeSlot("");
      toast.success("Appointment created successfully");
    } catch (error) {
      console.error("Failed to create appointment:", error);
      toast.error("Failed to create appointment");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800 border-green-200";
      case "cancelled": return "bg-red-100 text-red-800 border-red-200";
      case "no-show": return "bg-orange-100 text-orange-800 border-orange-200";
      case "confirmed": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(timeString);
      }
    }
    return slots;
  };

  const isTimeSlotBooked = (timeSlot: string) => {
    if (!appointments) return false;
    
    const [hours, minutes] = timeSlot.split(':');
    const slotTime = new Date(selectedDate);
    slotTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    return appointments.some(apt => {
      const aptTime = new Date(apt.appointmentDate);
      const aptEndTime = new Date(apt.appointmentDate + (apt.duration * 60 * 1000));
      return slotTime >= aptTime && slotTime < aptEndTime;
    });
  };

  const getAppointmentForTimeSlot = (timeSlot: string) => {
    if (!appointments) return null;
    
    const [hours, minutes] = timeSlot.split(':');
    const slotTime = new Date(selectedDate);
    slotTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    return appointments.find(apt => {
      const aptTime = new Date(apt.appointmentDate);
      return Math.abs(slotTime.getTime() - aptTime.getTime()) < 30 * 60 * 1000; // Within 30 minutes
    });
  };

  if (appointments === undefined || patients === undefined) {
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
          <h2 className="text-2xl font-bold text-gray-900">Appointment Calendar</h2>
          <p className="text-gray-600">Manage your daily schedule</p>
        </div>
        <button
          onClick={() => setShowNewAppointment(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          + New Appointment
        </button>
      </div>

      {/* Date Navigation */}
      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border">
        <button
          onClick={() => setSelectedDate(new Date(selectedDate.getTime() - 24 * 60 * 60 * 1000))}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <div className="flex-1 text-center">
          <h3 className="text-lg font-semibold">
            {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
        </div>
        <button
          onClick={() => setSelectedDate(new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000))}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          →
        </button>
        <button
          onClick={() => setSelectedDate(new Date())}
          className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
        >
          Today
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="grid grid-cols-1 divide-y">
          {generateTimeSlots().map((timeSlot) => {
            const appointment = getAppointmentForTimeSlot(timeSlot);
            const isBooked = isTimeSlotBooked(timeSlot);
            
            return (
              <div key={timeSlot} className="grid grid-cols-12 min-h-16">
                {/* Time Column */}
                <div className="col-span-2 p-4 bg-gray-50 border-r flex items-center">
                  <span className="text-sm font-medium text-gray-600">{timeSlot}</span>
                </div>
                
                {/* Appointment Column */}
                <div className="col-span-10 p-2">
                  {appointment ? (
                    <div className={`p-3 rounded-lg border ${getStatusColor(appointment.status)}`}>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">
                            {appointment.patient?.firstName} {appointment.patient?.lastName}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            {appointment.treatmentType} • {appointment.duration} min
                          </div>
                          {appointment.notes && (
                            <div className="text-sm text-gray-500 mt-1">{appointment.notes}</div>
                          )}
                        </div>
                        <div className="flex space-x-2 ml-4">
                          {appointment.status === "scheduled" && (
                            <>
                              <button
                                onClick={() => handleStatusUpdate(appointment._id, "confirmed")}
                                className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition-colors"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => handleStatusUpdate(appointment._id, "completed")}
                                className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition-colors"
                              >
                                Complete
                              </button>
                            </>
                          )}
                          {appointment.status !== "completed" && (
                            <button
                              onClick={() => handleStatusUpdate(appointment._id, "cancelled")}
                              className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedTimeSlot(timeSlot);
                        setShowNewAppointment(true);
                      }}
                      className="w-full h-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors text-gray-400 text-sm"
                    >
                      + Add appointment
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* New Appointment Modal */}
      {showNewAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">New Appointment</h3>
            <form onSubmit={handleCreateAppointment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <select 
                  value={selectedTimeSlot} 
                  onChange={(e) => setSelectedTimeSlot(e.target.value)}
                  required 
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Select time</option>
                  {generateTimeSlots().map((slot) => (
                    <option key={slot} value={slot} disabled={isTimeSlotBooked(slot)}>
                      {slot} {isTimeSlotBooked(slot) ? "(Booked)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Type</label>
                <select name="treatmentType" required className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option value="">Select treatment</option>
                  <option value="Cleaning & Exam">Cleaning & Exam</option>
                  <option value="Filling">Filling</option>
                  <option value="Crown">Crown</option>
                  <option value="Root Canal">Root Canal</option>
                  <option value="Extraction">Extraction</option>
                  <option value="Consultation">Consultation</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                <select name="duration" required className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="90">1.5 hours</option>
                  <option value="120">2 hours</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
                <textarea 
                  name="notes" 
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Any special notes or instructions..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Create Appointment
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewAppointment(false);
                    setSelectedTimeSlot("");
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
