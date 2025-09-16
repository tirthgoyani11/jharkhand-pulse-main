import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { DollarSign, TrendingUp, Home, ShoppingBag, Calendar, Users } from "lucide-react";

const revenueData = [
  { month: 'Jan', homestays: 850000, handicrafts: 320000, tours: 450000, events: 180000 },
  { month: 'Feb', homestays: 920000, handicrafts: 385000, tours: 520000, events: 220000 },
  { month: 'Mar', homestays: 1100000, handicrafts: 420000, tours: 680000, events: 280000 },
  { month: 'Apr', homestays: 1350000, handicrafts: 520000, tours: 850000, events: 350000 },
  { month: 'May', homestays: 980000, handicrafts: 380000, tours: 620000, events: 240000 },
  { month: 'Jun', homestays: 880000, handicrafts: 340000, tours: 520000, events: 200000 },
];

const revenueBySource = [
  { name: 'Homestays', value: 42, amount: 6080000, color: 'hsl(var(--gov-blue))' },
  { name: 'Tours & Packages', value: 35, amount: 4640000, color: 'hsl(var(--gov-saffron))' },
  { name: 'Handicrafts', value: 18, amount: 2365000, color: 'hsl(var(--gov-green))' },
  { name: 'Events & Festivals', value: 15, amount: 1470000, color: 'hsl(var(--primary))' },
];

const regionalRevenue = [
  { region: 'Ranchi Division', revenue: 3200000, growth: 15.2 },
  { region: 'South Chotanagpur', revenue: 2800000, growth: 12.8 },
  { region: 'North Chotanagpur', revenue: 2400000, growth: 18.5 },
  { region: 'Kolhan Division', revenue: 2100000, growth: 9.3 },
  { region: 'Palamu Division', revenue: 1900000, growth: 22.1 },
  { region: 'Santhal Pargana', revenue: 2155000, growth: 14.7 },
];

const monthlyGrowthData = [
  { month: 'Jan', growth: 8.5, target: 12.0 },
  { month: 'Feb', growth: 12.3, target: 12.0 },
  { month: 'Mar', growth: 18.7, target: 15.0 },
  { month: 'Apr', growth: 25.4, target: 18.0 },
  { month: 'May', growth: 14.2, target: 16.0 },
  { month: 'Jun', growth: 10.8, target: 14.0 },
];

export function RevenueTracking() {
  const totalRevenue = revenueBySource.reduce((sum, source) => sum + source.amount, 0);
  const avgGrowth = regionalRevenue.reduce((sum, region) => sum + region.growth, 0) / regionalRevenue.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-govNavy">Revenue Tracking</h2>
          <p className="text-muted-foreground">Tourism revenue analysis across all business verticals</p>
        </div>
        <div className="flex space-x-2">
          <Badge className="gov-badge-green">
            <DollarSign className="w-3 h-3 mr-1" />
            ₹{(totalRevenue / 10000000).toFixed(1)}Cr Total
          </Badge>
          <Badge className="gov-badge-saffron">
            <TrendingUp className="w-3 h-3 mr-1" />
            +{avgGrowth.toFixed(1)}% Growth
          </Badge>
        </div>
      </div>

      {/* Revenue Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Homestay Revenue</CardTitle>
            <Home className="h-4 w-4 text-govBlue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">₹{(6080000 / 100000).toFixed(1)}L</div>
            <p className="text-xs text-success">+15.3% from last period</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tour Packages</CardTitle>
            <Users className="h-4 w-4 text-govSaffron" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">₹{(4640000 / 100000).toFixed(1)}L</div>
            <p className="text-xs text-success">+22.1% from last period</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Handicrafts</CardTitle>
            <ShoppingBag className="h-4 w-4 text-govGreen" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">₹{(2365000 / 100000).toFixed(1)}L</div>
            <p className="text-xs text-success">+8.7% from last period</p>
          </CardContent>
        </Card>

        <Card className="gov-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events Revenue</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-govNavy">₹{(1470000 / 100000).toFixed(1)}L</div>
            <p className="text-xs text-success">+18.9% from last period</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Revenue Trends */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Monthly Revenue Breakdown</CardTitle>
            <CardDescription>Revenue by business vertical over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`} />
                <Tooltip 
                  formatter={(value) => [`₹${(Number(value) / 100000).toFixed(1)}L`]}
                  labelStyle={{ color: 'hsl(var(--govNavy))' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="homestays" 
                  stackId="1" 
                  stroke="hsl(var(--gov-blue))" 
                  fill="hsl(var(--gov-blue))" 
                  fillOpacity={0.8}
                />
                <Area 
                  type="monotone" 
                  dataKey="tours" 
                  stackId="1" 
                  stroke="hsl(var(--gov-saffron))" 
                  fill="hsl(var(--gov-saffron))" 
                  fillOpacity={0.8}
                />
                <Area 
                  type="monotone" 
                  dataKey="handicrafts" 
                  stackId="1" 
                  stroke="hsl(var(--gov-green))" 
                  fill="hsl(var(--gov-green))" 
                  fillOpacity={0.8}
                />
                <Area 
                  type="monotone" 
                  dataKey="events" 
                  stackId="1" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))" 
                  fillOpacity={0.8}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Source Distribution */}
        <Card className="gov-card">
          <CardHeader>
            <CardTitle className="text-govNavy">Revenue Distribution</CardTitle>
            <CardDescription>Share by business vertical</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueBySource}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBySource.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {revenueBySource.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">₹{(item.amount / 100000).toFixed(1)}L</div>
                    <div className="text-xs text-muted-foreground">{item.value}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Regional Performance */}
        <Card className="gov-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-govNavy">Regional Revenue Performance</CardTitle>
            <CardDescription>Revenue and growth by administrative divisions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionalRevenue.map((region) => (
                <div key={region.region} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <div className="font-medium text-govNavy">{region.region}</div>
                    <div className="text-sm text-muted-foreground">₹{(region.revenue / 100000).toFixed(1)} Lakhs</div>
                  </div>
                  <div className="text-right">
                    <Badge className={region.growth > 15 ? "gov-badge-green" : "gov-badge-saffron"}>
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +{region.growth}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Growth vs Target */}
      <Card className="gov-card">
        <CardHeader>
          <CardTitle className="text-govNavy">Growth Performance vs Targets</CardTitle>
          <CardDescription>Monthly growth rate comparison with set targets</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `${value}%`} />
              <Tooltip formatter={(value) => [`${value}%`]} />
              <Line 
                type="monotone" 
                dataKey="growth" 
                stroke="hsl(var(--gov-saffron))" 
                strokeWidth={3}
                name="Actual Growth"
                dot={{ fill: 'hsl(var(--gov-saffron))', strokeWidth: 2, r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="hsl(var(--gov-green))" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Target"
                dot={{ fill: 'hsl(var(--gov-green))', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}