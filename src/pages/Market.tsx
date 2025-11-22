import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart, ComposedChart } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Activity, Percent, Package, Globe, Home } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const Market = () => {
  // Latest CPI Data (December 2024)
  const cpiData = [
    { category: "Overall CPI", yoy: 6.8, mom: -0.8, trend: "up" },
    { category: "Fresh Products", yoy: 11.3, mom: -4.4, trend: "up" },
    { category: "Local Products", yoy: 6.9, mom: -1.2, trend: "up" },
    { category: "Imported Products", yoy: 6.6, mom: 0.5, trend: "up" },
  ];

  // Current Commodity Prices (Latest Week - December 2024)
  const commodities = [
    { name: "Rice", price: 887.97, change: -1.13, volume: "5,653 tons", trend: "down", color: "hsl(var(--chart-1))" },
    { name: "Beans", price: 726.65, change: -0.8, volume: "7,567 tons", trend: "down", color: "hsl(var(--chart-2))" },
    { name: "Vegetables", price: 511.07, change: -3.22, volume: "4,382 tons", trend: "down", color: "hsl(var(--chart-3))" },
    { name: "Maize", price: 446.81, change: -2.6, volume: "5,460 tons", trend: "down", color: "hsl(var(--chart-4))" },
    { name: "Potatoes", price: 389.08, change: -4.71, volume: "7,255 tons", trend: "down", color: "hsl(var(--chart-5))" },
    { name: "Cassava", price: 295.07, change: -3.49, volume: "7,759 tons", trend: "down", color: "hsl(var(--primary))" },
  ];

  // Historical CPI Trends (2024)
  const cpiHistory = [
    { month: "Mar", yoy: 4.2, mom: 1.1, avg: 10.2 },
    { month: "Apr", yoy: 4.5, mom: 1.4, avg: 9.1 },
    { month: "Jun", yoy: 5.0, mom: -0.4, avg: 7.7 },
    { month: "Jul", yoy: 4.9, mom: -0.1, avg: 7.2 },
    { month: "Sep", yoy: 2.5, mom: 1.2, avg: 5.7 },
    { month: "Dec", yoy: 6.8, mom: -0.8, avg: 5.7 },
  ];

  // Price comparison data
  const priceComparison = [
    { commodity: "Rice", price: 887.97 },
    { commodity: "Beans", price: 726.65 },
    { commodity: "Vegetables", price: 511.07 },
    { commodity: "Maize", price: 446.81 },
    { commodity: "Potatoes", price: 389.08 },
    { commodity: "Cassava", price: 295.07 },
  ];

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-primary/10">
          <Activity className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Market Intelligence & CPI Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Real-time commodity prices and consumer price index trends across Rwanda (NISR December 2024)
          </p>
        </div>
      </div>

      {/* CPI Overview Cards */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Consumer Price Index (CPI) - December 2024</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Overall CPI Card */}
          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-blue-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-blue-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Percent className="h-4 w-4" />
                  Urban CPI
                </p>
                <p className="text-4xl font-bold text-foreground">+6.8%</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                  Year-on-Year
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-500/20">
                <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Monthly: -0.8% (Dec 2024)</p>
            </div>
          </div>

          {/* Fresh Products Card */}
          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-green-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-green-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Fresh Products
                </p>
                <p className="text-4xl font-bold text-foreground">+11.3%</p>
                <p className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Highest Annual Growth
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-500/20">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Monthly: -4.4% (Seasonal decrease)</p>
            </div>
          </div>

          {/* Local Products Card */}
          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-amber-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-amber-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Local Products
                </p>
                <p className="text-4xl font-bold text-foreground">+6.9%</p>
                <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                  Year-on-Year
                </p>
              </div>
              <div className="p-3 rounded-lg bg-amber-500/20">
                <Home className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Monthly: -1.2% (Dec 2024)</p>
            </div>
          </div>

          {/* Imported Products Card */}
          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-purple-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-purple-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Imported Products
                </p>
                <p className="text-4xl font-bold text-foreground">+6.6%</p>
                <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
                  Year-on-Year
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-500/20">
                <Globe className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Monthly: +0.5% (Dec 2024)</p>
            </div>
          </div>
        </div>
      </div>

      {/* CPI Trends Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Urban CPI Trends - 2024</CardTitle>
          <CardDescription>Year-on-Year, Month-on-Month, and Average Inflation Rates</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={cpiHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)"
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="avg"
                fill="hsl(var(--chart-3))"
                stroke="hsl(var(--chart-3))"
                fillOpacity={0.2}
                name="Average Inflation (%)"
              />
              <Line
                type="monotone"
                dataKey="yoy"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                name="Year-on-Year (%)"
                dot={{ fill: "hsl(var(--primary))", r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="mom"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Month-on-Month (%)"
                dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Current Commodity Prices */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Current Commodity Prices - December 2024</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {commodities.map((commodity) => (
            <Card key={commodity.name} className="transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{commodity.name}</CardTitle>
                    <CardDescription>Per kilogram (RWF)</CardDescription>
                  </div>
                  <div className={`p-2 rounded-lg ${commodity.trend === "up" ? "bg-green-500/10" : "bg-red-500/10"}`}>
                    {commodity.trend === "up" ? (
                      <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    {commodity.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-muted-foreground">RWF</span>
                </div>
                <div className="flex items-center justify-between">
                  <Badge
                    variant={commodity.trend === "up" ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {commodity.change > 0 ? "+" : ""}{commodity.change}%
                  </Badge>
                  <span className="text-xs text-muted-foreground">vs last week</span>
                </div>
                <div className="pt-4 border-t border-border/50 space-y-2">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    Weekly Volume: {commodity.volume}
                  </p>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${Math.abs(commodity.change) * 10}%`,
                        backgroundColor: commodity.color
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Price Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Commodity Price Comparison</CardTitle>
          <CardDescription>Current market prices (RWF per kg) - December 2024</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={priceComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="commodity" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)"
                }}
              />
              <Bar dataKey="price" fill="hsl(var(--primary))" radius={[0, 8, 8, 0]} name="Price (RWF/kg)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Price Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Market Data</CardTitle>
          <CardDescription>Comprehensive overview of commodity prices and trading volumes</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Commodity</TableHead>
                <TableHead className="text-right">Price (RWF/kg)</TableHead>
                <TableHead className="text-right">Weekly Change</TableHead>
                <TableHead className="text-right">Weekly Volume</TableHead>
                <TableHead>Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {commodities.map((commodity) => (
                <TableRow key={commodity.name} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{commodity.name}</TableCell>
                  <TableCell className="text-right font-semibold">{commodity.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={commodity.trend === "up" ? "default" : "destructive"}>
                      {commodity.change > 0 ? "+" : ""}{commodity.change}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">{commodity.volume}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {commodity.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      )}
                      <span className="text-sm text-muted-foreground capitalize">{commodity.trend}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Market Insights */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Key Market Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-green-500/10">
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Fresh Products Lead Inflation</p>
              <p className="text-xs text-muted-foreground">Fresh products showed highest YoY increase at 11.3%, though declining monthly by 4.4%</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Percent className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Urban CPI Rises to 6.8%</p>
              <p className="text-xs text-muted-foreground">December 2024 saw urban CPI increase to 6.8% YoY, up from 3.8% in October 2024</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10">
              <DollarSign className="h-4 w-4 text-amber-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Price Stabilization Trend</p>
              <p className="text-xs text-muted-foreground">Most commodities showing weekly price decreases, indicating potential market stabilization</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Globe className="h-4 w-4 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Import Price Competitiveness</p>
              <p className="text-xs text-muted-foreground">Some imported crops (rice, wheat) remain cheaper than local alternatives despite 6.6% YoY increase</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Source Footer */}
      <div className="text-center text-sm text-muted-foreground border-t pt-4">
        <p>Data Source: National Institute of Statistics of Rwanda (NISR) • December 2024 Consumer Price Index Report</p>
        <p className="text-xs mt-1">Prices and volumes based on latest weekly market surveys across Rwanda</p>
      </div>
    </div>
  );
};

export default Market;
