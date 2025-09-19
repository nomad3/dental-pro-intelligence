import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";

interface CommunicationCenterProps {
  practiceId: Id<"practices">;
}

interface IntegrationManagerProps {
  practiceId: Id<"practices">;
}

export function CommunicationCenter({ practiceId }: CommunicationCenterProps) {
  const [selectedTab, setSelectedTab] = useState("messages");
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [selectedPatients, setSelectedPatients] = useState<Id<"patients">[]>([]);

  const communications = useQuery(api.communications.getCommunications, { practiceId });
  const patients = useQuery(api.patients.getPatients, { practiceId, limit: 100 });
  const campaigns = useQuery(api.communications.getCampaigns, { practiceId });
  
  const sendMessage = useMutation(api.communications.sendMessage);
  const createCampaign = useMutation(api.communications.createCampaign);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    if (selectedPatients.length === 0) {
      toast.error("Please select at least one patient");
      return;
    }

    try {
      for (const patientId of selectedPatients) {
        await sendMessage({
          practiceId,
          patientId,
          type: formData.get('type') as string,
          content: formData.get('content') as string,
        });
      }
      
      setShowNewMessage(false);
      setSelectedPatients([]);
      toast.success(`Message sent to ${selectedPatients.length} patient(s)`);
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Failed to send message");
    }
  };

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    try {
      await createCampaign({
        practiceId,
        name: formData.get('name') as string,
        type: formData.get('campaignType') as string,
        targetAudience: formData.get('targetAudience') as string,
        message: formData.get('message') as string,
        channel: formData.get('channel') as string,
      });
      
      toast.success("Campaign created successfully");
    } catch (error) {
      console.error("Failed to create campaign:", error);
      toast.error("Failed to create campaign");
    }
  };

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case "sms": return "📱";
      case "email": return "✉️";
      case "call": return "📞";
      case "portal": return "💻";
      default: return "💬";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent": return "text-blue-600";
      case "delivered": return "text-green-600";
      case "read": return "text-purple-600";
      case "replied": return "text-indigo-600";
      case "failed": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  if (communications === undefined || patients === undefined || campaigns === undefined) {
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
          <h2 className="text-2xl font-bold text-gray-900">Communication Center</h2>
          <p className="text-gray-600">Manage patient communications and campaigns</p>
        </div>
        <button
          onClick={() => setShowNewMessage(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          + New Message
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setSelectedTab("messages")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === "messages"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Messages
          </button>
          <button
            onClick={() => setSelectedTab("campaigns")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === "campaigns"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Campaigns
          </button>
          <button
            onClick={() => setSelectedTab("templates")}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedTab === "templates"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Templates
          </button>
        </nav>
      </div>

      {/* Messages Tab */}
      {selectedTab === "messages" && (
        <div className="bg-white rounded-lg border overflow-hidden">
          <div className="px-6 py-4 border-b bg-gray-50">
            <h3 className="font-semibold text-gray-900">Recent Communications</h3>
          </div>
          <div className="divide-y max-h-96 overflow-y-auto">
            {communications.map((comm) => {
              const patient = patients.find(p => p._id === comm.patientId);
              return (
                <div key={comm._id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">{getMessageTypeIcon(comm.type)}</span>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">
                            {patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient'}
                          </span>
                          <span className={`text-xs font-medium ${getStatusColor(comm.status)}`}>
                            {comm.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                          {comm.content}
                        </p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>{formatDate(comm.timestamp)}</span>
                          <span className="capitalize">{comm.direction}</span>
                          {comm.campaignId && (
                            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              Campaign
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {communications.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                <div className="text-4xl mb-4">💬</div>
                <p>No communications yet</p>
                <p className="text-sm mt-1">Send your first message to get started</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Campaigns Tab */}
      {selectedTab === "campaigns" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Marketing Campaigns</h3>
            <button
              onClick={() => {/* Show campaign modal */}}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              + New Campaign
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((campaign) => (
              <div key={campaign._id} className="bg-white rounded-lg border p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{campaign.name}</h4>
                    <p className="text-sm text-gray-600 capitalize">{campaign.type}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                    campaign.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    campaign.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {campaign.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Target:</span>
                    <span className="font-medium">{campaign.targetCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sent:</span>
                    <span className="font-medium">{campaign.sentCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Response Rate:</span>
                    <span className="font-medium">
                      {campaign.sentCount > 0 ? ((campaign.responseCount / campaign.sentCount) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-gray-600 line-clamp-2">{campaign.message}</p>
                </div>
              </div>
            ))}
            
            {campaigns.length === 0 && (
              <div className="col-span-full bg-white rounded-lg border p-8 text-center text-gray-500">
                <div className="text-4xl mb-4">📢</div>
                <p>No campaigns yet</p>
                <p className="text-sm mt-1">Create your first marketing campaign</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Templates Tab */}
      {selectedTab === "templates" && (
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "Appointment Reminder",
                content: "Hi {patient_name}, this is a reminder of your appointment tomorrow at {time}. Please call if you need to reschedule.",
                type: "sms"
              },
              {
                name: "Treatment Follow-up",
                content: "Hi {patient_name}, how are you feeling after your {treatment} yesterday? Please call if you have any concerns.",
                type: "sms"
              },
              {
                name: "Recall Notice",
                content: "It's time for your regular cleaning! Please call us to schedule your next appointment.",
                type: "email"
              },
              {
                name: "Birthday Greeting",
                content: "Happy Birthday {patient_name}! We hope you have a wonderful day. Don't forget to schedule your next cleaning!",
                type: "sms"
              }
            ].map((template, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{template.name}</h4>
                  <span className="text-lg">{getMessageTypeIcon(template.type)}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{template.content}</p>
                <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors">
                  Use Template
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Message Modal */}
      {showNewMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <h3 className="text-lg font-semibold mb-4">Send Message</h3>
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message Type</label>
                <select name="type" required className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option value="sms">SMS</option>
                  <option value="email">Email</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Recipients ({selectedPatients.length} selected)
                </label>
                <div className="border border-gray-300 rounded-lg p-3 max-h-32 overflow-y-auto">
                  {patients.map((patient) => (
                    <label key={patient._id} className="flex items-center space-x-2 py-1">
                      <input
                        type="checkbox"
                        checked={selectedPatients.includes(patient._id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedPatients([...selectedPatients, patient._id]);
                          } else {
                            setSelectedPatients(selectedPatients.filter(id => id !== patient._id));
                          }
                        }}
                        className="rounded"
                      />
                      <span className="text-sm">{patient.firstName} {patient.lastName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  name="content" 
                  required
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Type your message here..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Send Message
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewMessage(false);
                    setSelectedPatients([]);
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

export function IntegrationManager({ practiceId }: IntegrationManagerProps) {
  const integrations = useQuery(api.communications.getIntegrations, { practiceId });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            name: "NetSuite ERP", 
            icon: "💼", 
            status: "connected",
            description: "Financial data and accounting integration",
            lastSync: "2 minutes ago"
          },
          { 
            name: "ADP Workforce", 
            icon: "👥", 
            status: "connected",
            description: "Payroll and employee management",
            lastSync: "5 minutes ago"
          },
          { 
            name: "Dental Intel", 
            icon: "📊", 
            status: "connected",
            description: "Practice analytics and benchmarking",
            lastSync: "1 minute ago"
          },
          { 
            name: "Local Server", 
            icon: "🖥️", 
            status: "syncing",
            description: "Practice management system data",
            lastSync: "Syncing now..."
          },
        ].map((integration, i) => (
          <div key={i} className="bg-white border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{integration.icon}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                integration.status === 'connected' ? 'bg-green-100 text-green-800' :
                integration.status === 'syncing' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {integration.status.toUpperCase()}
              </span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">{integration.name}</h4>
            <p className="text-sm text-gray-600 mb-3">{integration.description}</p>
            <div className="text-xs text-gray-500 mb-4">
              Last sync: {integration.lastSync}
            </div>
            <button className={`w-full py-2 px-3 rounded text-sm font-medium transition-colors ${
              integration.status === 'connected' 
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}>
              {integration.status === 'connected' ? 'Configure' : 'Connect'}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Integration Health</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <div className="font-medium text-gray-900">All Systems Operational</div>
                <div className="text-sm text-green-600">Data synchronization is running smoothly</div>
              </div>
            </div>
            <div className="text-sm text-gray-500">Last checked: 30 seconds ago</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">99.9%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">1.2s</div>
              <div className="text-sm text-gray-600">Avg Sync Time</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-600">Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
