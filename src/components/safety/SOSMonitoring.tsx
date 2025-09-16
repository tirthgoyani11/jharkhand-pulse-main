import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, Phone, MapPin, Clock, Users, CheckCircle, XCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const sosAlerts = [
  {
    id: "SOS-2024-001",
    type: "Medical Emergency",
    location: "Ranchi - Jagannath Temple Area",
    time: "2 mins ago",
    status: "Active",
    priority: "High",
    coordinates: "23.3441° N, 85.3096° E"
  },
  {
    id: "SOS-2024-002", 
    type: "Vehicle Breakdown",
    location: "Jamshedpur - Tata Steel Area",
    time: "15 mins ago",
    status: "In Progress",
    priority: "Medium",
    coordinates: "22.8046° N, 86.2029° E"
  },
  {
    id: "SOS-2024-003",
    type: "Lost Tourist",
    location: "Deoghar - Baba Baidyanath Temple",
    time: "32 mins ago", 
    status: "Resolved",
    priority: "Low",
    coordinates: "24.4846° N, 86.6948° E"
  }
];

const incidentData = [
  { month: 'Jan', medical: 12, safety: 8, vehicle: 15, lost: 5 },
  { month: 'Feb', medical: 15, safety: 6, vehicle: 18, lost: 7 },
  { month: 'Mar', medical: 18, safety: 12, vehicle: 22, lost: 9 },
  { month: 'Apr', medical: 22, safety: 15, vehicle: 28, lost: 12 },
  { month: 'May', medical: 16, safety: 9, vehicle: 20, lost: 8 },
  { month: 'Jun', medical: 14, safety: 7, vehicle: 16, lost: 6 },
];

const responseTimeData = [
  { type: 'Medical', avgTime: 8.5, target: 10 },
  { type: 'Safety', avgTime: 12.3, target: 15 },
  { type: 'Vehicle', avgTime: 18.7, target: 20 },
  { type: 'Lost Tourist', avgTime: 25.4, target: 30 },
];

const grievanceStats = [
  { category: 'Service Quality', count: 45, resolved: 38, pending: 7 },
  { category: 'Pricing Issues', count: 32, resolved: 29, pending: 3 },
  { category: 'Transportation', count: 28, resolved: 22, pending: 6 },
  { category: 'Accommodation', count: 21, resolved: 18, pending: 3 },
  { category: 'Food Safety', count: 15, resolved: 14, pending: 1 },
];

export function SOSMonitoring() {
  const totalIncidents = incidentData[incidentData.length - 1];
  const currentMonthTotal = totalIncidents.medical + totalIncidents.safety + totalIncidents.vehicle + totalIncidents.lost;
  const activeAlerts = sosAlerts.filter(alert => alert.status === "Active").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-govNavy">Emergency & Safety Monitoring</h2>
          <p className="text-muted-foreground">Real-time emergency response and safety analytics</p>
        </div>
        <div className="flex space-x-2">
          <Badge variant="destructive" className="animate-pulse">
            <AlertTriangle className="w-3 h-3 mr-1" />
            {activeAlerts} Active Alerts
          </Badge>
          <Badge className="gov-badge-green">
            <Shield className="w-3 h-3 mr-1" />
            Safety Score: 94.2%
          </Badge>
        </div>
      </div>

      {/* Emergency Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="gov-card border-destructive/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Emergency Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{activeAlerts}</div>
            <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Teams</CardTitle>
            <Users className="h-4 w-4 text-govBlue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">24</div>
            <p className="text-xs text-success">18 active, 6 standby</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-govSaffron" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">12.5 min</div>
            <p className="text-xs text-success">-2.3 min from target</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Incidents</CardTitle>
            <Shield className="h-4 w-4 text-govGreen" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">{currentMonthTotal}</div>
            <p className="text-xs text-warning">+8.5% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card className="gov-card">
        <CardHeader>
          <CardTitle className="text-govNavy flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-destructive" />
            Active Emergency Alerts
          </CardTitle>
          <CardDescription>Real-time emergency situations requiring attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sosAlerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-4 rounded-lg border-2 ${
                  alert.status === 'Active' 
                    ? 'border-destructive/50 bg-destructive/5' 
                    : alert.status === 'In Progress'
                    ? 'border-warning/50 bg-warning/5'
                    : 'border-success/50 bg-success/5'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          alert.priority === 'High' ? 'destructive' : 
                          alert.priority === 'Medium' ? 'default' : 'secondary'
                        }
                      >
                        {alert.priority} Priority
                      </Badge>
                      <Badge 
                        variant={
                          alert.status === 'Active' ? 'destructive' : 
                          alert.status === 'In Progress' ? 'default' : 'secondary'
                        }
                      >
                        {alert.status}
                      </Badge>
                    </div>
                    <h4 className="font-semibold text-govNavy">{alert.type}</h4>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {alert.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {alert.time}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{alert.coordinates}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <MapPin className="w-4 h-4 mr-1" />
                      View Map
                    </Button>
                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4 mr-1" />
                      Contact
                    </Button>
                    {alert.status === 'Active' && (
                      <Button size="sm" variant="default">
                        Respond
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Analytics Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Incident Trends */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Incident Type Trends</CardTitle>
            <CardDescription>Monthly breakdown by incident category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={incidentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="medical" stroke="hsl(var(--destructive))" strokeWidth={2} name="Medical" />
                <Line type="monotone" dataKey="safety" stroke="hsl(var(--warning))" strokeWidth={2} name="Safety" />
                <Line type="monotone" dataKey="vehicle" stroke="hsl(var(--gov-blue))" strokeWidth={2} name="Vehicle" />
                <Line type="monotone" dataKey="lost" stroke="hsl(var(--gov-green))" strokeWidth={2} name="Lost Tourist" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Response Time Performance */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Response Time Performance</CardTitle>
            <CardDescription>Average response times vs targets by incident type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="type" />
                <YAxis tickFormatter={(value) => `${value}m`} />
                <Tooltip formatter={(value) => [`${value} minutes`]} />
                <Bar dataKey="avgTime" fill="hsl(var(--gov-saffron))" name="Actual Time" />
                <Bar dataKey="target" fill="hsl(var(--gov-green))" opacity={0.6} name="Target Time" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Grievance Tracking */}
        <Card className="gov-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-govNavy">Grievance Resolution Status</CardTitle>
            <CardDescription>Tourist complaints and resolution tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {grievanceStats.map((grievance) => (
                <div key={grievance.category} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <div className="font-medium text-govNavy">{grievance.category}</div>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center text-sm text-success">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        {grievance.resolved} Resolved
                      </div>
                      <div className="flex items-center text-sm text-warning">
                        <XCircle className="w-4 h-4 mr-1" />
                        {grievance.pending} Pending
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-govNavy">{grievance.count}</div>
                    <div className="text-xs text-muted-foreground">Total Cases</div>
                  </div>
                  <div className="ml-4">
                    <div className={`text-sm font-medium ${
                      (grievance.resolved / grievance.count) > 0.9 ? 'text-success' : 
                      (grievance.resolved / grievance.count) > 0.7 ? 'text-warning' : 'text-destructive'
                    }`}>
                      {((grievance.resolved / grievance.count) * 100).toFixed(1)}%
                    </div>
                    <div className="text-xs text-muted-foreground">Resolution Rate</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}