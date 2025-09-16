import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Users, TrendingUp, MapPin, Clock } from "lucide-react";

const footfallData = [
  { month: 'Jan', domestic: 12000, foreign: 800, total: 12800 },
  { month: 'Feb', domestic: 15000, foreign: 1200, total: 16200 },
  { month: 'Mar', domestic: 18000, foreign: 1500, total: 19500 },
  { month: 'Apr', domestic: 22000, foreign: 1800, total: 23800 },
  { month: 'May', domestic: 16000, foreign: 1000, total: 17000 },
  { month: 'Jun', domestic: 14000, foreign: 900, total: 14900 },
];

const locationData = [
  { name: 'Ranchi', visitors: 45000, growth: 12 },
  { name: 'Jamshedpur', visitors: 38000, growth: 8 },
  { name: 'Dhanbad', visitors: 32000, growth: 15 },
  { name: 'Bokaro', visitors: 28000, growth: 6 },
  { name: 'Deoghar', visitors: 35000, growth: 18 },
];

const circuitData = [
  { name: 'Heritage Circuit', value: 35, color: 'hsl(var(--gov-saffron))' },
  { name: 'Eco Tourism', value: 28, color: 'hsl(var(--gov-green))' },
  { name: 'Adventure', value: 20, color: 'hsl(var(--gov-blue))' },
  { name: 'Religious', value: 17, color: 'hsl(var(--primary))' },
];

const timeSlotData = [
  { time: '6-9 AM', visitors: 15 },
  { time: '9-12 PM', visitors: 35 },
  { time: '12-3 PM', visitors: 45 },
  { time: '3-6 PM', visitors: 38 },
  { time: '6-9 PM', visitors: 25 },
  { time: '9-12 AM', visitors: 8 },
];

export function TouristAnalytics() {
  const totalVisitors = footfallData.reduce((sum, month) => sum + month.total, 0);
  const avgGrowth = locationData.reduce((sum, loc) => sum + loc.growth, 0) / locationData.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-govNavy">Tourist Analytics</h2>
          <p className="text-muted-foreground">Comprehensive footfall and visitor analysis across Jharkhand</p>
        </div>
        <Badge className="gov-badge-saffron">
          <TrendingUp className="w-3 h-3 mr-1" />
          +{avgGrowth.toFixed(1)}% Growth
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
            <Users className="h-4 w-4 text-govSaffron" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">{totalVisitors.toLocaleString()}</div>
            <p className="text-xs text-success">+12.5% from last period</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Foreign Tourists</CardTitle>
            <MapPin className="h-4 w-4 text-govGreen" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">7,200</div>
            <p className="text-xs text-success">+18.2% from last period</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peak Hours</CardTitle>
            <Clock className="h-4 w-4 text-govBlue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">12-3 PM</div>
            <p className="text-xs text-muted-foreground">45% of daily visits</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Circuit</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">Heritage</div>
            <p className="text-xs text-muted-foreground">35% of all visits</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Footfall Trend */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Monthly Footfall Trend</CardTitle>
            <CardDescription>Domestic vs Foreign tourist arrivals</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={footfallData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="domestic" fill="hsl(var(--gov-blue))" name="Domestic" />
                <Bar dataKey="foreign" fill="hsl(var(--gov-saffron))" name="Foreign" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Location-wise Distribution */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Location-wise Visitors</CardTitle>
            <CardDescription>Top destinations with growth rates</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={locationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [value?.toLocaleString(), "Visitors"]} />
                <Bar dataKey="visitors" fill="hsl(var(--gov-green))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tourism Circuit Distribution */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Tourism Circuit Preferences</CardTitle>
            <CardDescription>Popular tourism categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={circuitData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {circuitData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {circuitData.map((item) => (
                <div key={item.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Slot Analysis */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Hourly Visitor Pattern</CardTitle>
            <CardDescription>Average visitor distribution by time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timeSlotData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="hsl(var(--gov-saffron))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--gov-saffron))', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}