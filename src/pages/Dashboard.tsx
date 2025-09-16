import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  MapPin, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const overviewData = [
  { month: 'Jan', tourists: 12800, revenue: 1800000, incidents: 25 },
  { month: 'Feb', tourists: 16200, revenue: 2045000, incidents: 31 },
  { month: 'Mar', tourists: 19500, revenue: 2480000, incidents: 39 },
  { month: 'Apr', tourists: 23800, revenue: 3070000, incidents: 57 },
  { month: 'May', tourists: 17000, revenue: 2220000, incidents: 43 },
  { month: 'Jun', tourists: 14900, revenue: 1940000, incidents: 37 },
];

const quickStats = [
  {
    title: "Active Tourists",
    value: "14,892",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "govBlue"
  },
  {
    title: "Revenue Today", 
    value: "₹2.4L",
    change: "+8.2%",
    trend: "up",
    icon: DollarSign,
    color: "govGreen"
  },
  {
    title: "SOS Alerts",
    value: "3",
    change: "-2 from yesterday",
    trend: "down",
    icon: AlertTriangle,
    color: "destructive"
  },
  {
    title: "Locations Active",
    value: "47",
    change: "95% operational",
    trend: "stable",
    icon: MapPin,
    color: "govSaffron"
  }
];

const recentAlerts = [
  {
    type: "Medical Emergency",
    location: "Ranchi - Jagannath Temple",
    time: "2 mins ago",
    status: "Active",
    priority: "High"
  },
  {
    type: "Vehicle Breakdown", 
    location: "Jamshedpur - Steel Plant Area",
    time: "15 mins ago",
    status: "In Progress",
    priority: "Medium"
  },
  {
    type: "Lost Tourist Resolved",
    location: "Deoghar Temple Complex",
    time: "1 hour ago", 
    status: "Resolved",
    priority: "Low"
  }
];

export function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-govNavy">
              <span className="gov-gradient-text">Jharkhand Tourism</span> Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Smart Digital Platform for Eco & Cultural Tourism Analytics
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="gov-badge-saffron">
              <Shield className="w-3 h-3 mr-1" />
              System Status: Operational
            </Badge>
            <Badge className="gov-badge-green">
              <CheckCircle className="w-3 h-3 mr-1" />  
              24/7 Monitoring Active
            </Badge>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {quickStats.map((stat) => (
            <Card key={stat.title} className="gov-card hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 text-${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-govNavy">{stat.value}</div>
                <p className={`text-xs ${
                  stat.trend === 'up' ? 'text-success' : 
                  stat.trend === 'down' ? 'text-warning' : 'text-muted-foreground'
                }`}>
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts and Analytics */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Tourist & Revenue Trends */}
          <Card className="gov-card lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-govNavy">Tourism Overview</CardTitle>
              <CardDescription>Monthly tourist arrivals and revenue generation</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={overviewData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" tickFormatter={(value) => (value / 1000).toFixed(0) + 'K'} />
                  <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => '₹' + (value / 100000).toFixed(0) + 'L'} />
                  <Tooltip 
                    formatter={(value, name) => {
                      if (name === 'tourists') return [value.toLocaleString(), 'Tourists'];
                      if (name === 'revenue') return ['₹' + (Number(value) / 100000).toFixed(1) + 'L', 'Revenue'];
                      return [value, name];
                    }}
                  />
                  <Bar yAxisId="left" dataKey="tourists" fill="hsl(var(--gov-saffron))" name="tourists" />
                  <Bar yAxisId="right" dataKey="revenue" fill="hsl(var(--gov-blue))" name="revenue" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent SOS Alerts */}
          <Card className="gov-card">
            <CardHeader>
              <CardTitle className="text-govNavy flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-destructive" />
                Recent Alerts
              </CardTitle>
              <CardDescription>Latest SOS and safety incidents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentAlerts.map((alert, index) => (
                <div key={index} className="p-3 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant={
                        alert.priority === 'High' ? 'destructive' : 
                        alert.priority === 'Medium' ? 'default' : 'secondary'
                      }
                      className="text-xs"
                    >
                      {alert.priority}
                    </Badge>
                    <Badge 
                      variant={
                        alert.status === 'Active' ? 'destructive' : 
                        alert.status === 'In Progress' ? 'default' : 'secondary'
                      }
                      className="text-xs"
                    >
                      {alert.status}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm text-govNavy">{alert.type}</h4>
                  <p className="text-xs text-muted-foreground">{alert.location}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full">
                View All Alerts
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Access Sections */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="gov-card hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-govNavy flex items-center">
                <Users className="w-5 h-5 mr-2 text-govSaffron" />
                Tourist Analytics
              </CardTitle>
              <CardDescription>Footfall analysis and visitor trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">This Month</span>
                  <span className="font-medium">14,892 visitors</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Growth Rate</span>
                  <Badge className="gov-badge-green">+12.5%</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Analytics
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardContent>
          </Card>

          <Card className="gov-card hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-govNavy flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-govGreen" />
                Revenue Tracking
              </CardTitle>
              <CardDescription>Financial performance across verticals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Revenue</span>
                  <span className="font-medium">₹1.45Cr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Top Source</span>
                  <Badge className="gov-badge-saffron">Homestays 42%</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Revenue
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardContent>
          </Card>

          <Card className="gov-card hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-govNavy flex items-center">
                <Shield className="w-5 h-5 mr-2 text-destructive" />
                Safety Monitoring
              </CardTitle>
              <CardDescription>Emergency response and safety stats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Alerts</span>
                  <span className="font-medium text-destructive">3 Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Response Time</span>
                  <Badge className="gov-badge-green">12.5 min avg</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Safety Dashboard
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}