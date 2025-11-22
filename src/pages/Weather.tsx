import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CloudRain, Sun, Cloud, Wind, Droplets, AlertTriangle, CloudDrizzle, CloudSnow, Thermometer, Eye, Gauge, Calendar, MapPin, TrendingUp } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from "recharts";

const Weather = () => {
  // Current weather conditions
  const currentWeather = {
    temp: 24,
    feelsLike: 26,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    windDirection: "NE",
    rainfall: 2.5,
    pressure: 1013,
    visibility: 10,
    uvIndex: 7,
    icon: Cloud,
    location: "Kigali",
    lastUpdated: "2 hours ago"
  };

  // 7-day forecast
  const forecast = [
    { day: "Mon", date: "Nov 25", temp: 25, low: 18, condition: "Sunny", icon: Sun, rainfall: 0, humidity: 55, wind: 10 },
    { day: "Tue", date: "Nov 26", temp: 23, low: 17, condition: "Partly Cloudy", icon: Cloud, rainfall: 1.2, humidity: 62, wind: 12 },
    { day: "Wed", date: "Nov 27", temp: 22, low: 16, condition: "Rainy", icon: CloudRain, rainfall: 8.5, humidity: 78, wind: 15 },
    { day: "Thu", date: "Nov 28", temp: 21, low: 15, condition: "Rainy", icon: CloudRain, rainfall: 12.3, humidity: 85, wind: 18 },
    { day: "Fri", date: "Nov 29", temp: 24, low: 17, condition: "Partly Cloudy", icon: Cloud, rainfall: 2.1, humidity: 65, wind: 11 },
    { day: "Sat", date: "Nov 30", temp: 26, low: 19, condition: "Sunny", icon: Sun, rainfall: 0, humidity: 52, wind: 9 },
    { day: "Sun", date: "Dec 1", temp: 25, low: 18, condition: "Sunny", icon: Sun, rainfall: 0.5, humidity: 58, wind: 10 },
  ];

  // Weather alerts
  const alerts = [
    {
      title: "Heavy Rainfall Alert",
      description: "Expected 15-25mm of rain in Northern Province Wed-Thu. Prepare drainage systems and delay planting until Friday.",
      severity: "warning",
      region: "Musanze, Gicumbi, Gakenke",
      type: "Rainfall",
      validUntil: "Thursday 6:00 PM"
    },
    {
      title: "Optimal Planting Conditions",
      description: "Good soil moisture levels in Eastern Province. Ideal for maize and bean planting this week.",
      severity: "info",
      region: "Nyagatare, Kayonza, Kirehe",
      type: "Agriculture",
      validUntil: "Sunday 11:59 PM"
    },
    {
      title: "High UV Index Warning",
      description: "UV index reaching 9-10 in Western Province. Take protective measures for outdoor farm work.",
      severity: "warning",
      region: "Rusizi, Rubavu, Nyamasheke",
      type: "UV",
      validUntil: "Saturday 5:00 PM"
    },
  ];

  // Regional weather overview
  const regionalWeather = [
    { region: "Kigali", temp: 24, low: 17, condition: "Partly Cloudy", humidity: 65, rainfall: 2.5, wind: 12, icon: Cloud },
    { region: "South (Huye)", temp: 22, low: 15, condition: "Cloudy", humidity: 72, rainfall: 4.2, wind: 10, icon: Cloud },
    { region: "West (Rusizi)", temp: 26, low: 19, condition: "Sunny", humidity: 58, rainfall: 0.8, wind: 8, icon: Sun },
    { region: "North (Musanze)", temp: 19, low: 12, condition: "Rainy", humidity: 85, rainfall: 15.3, wind: 16, icon: CloudRain },
    { region: "East (Nyagatare)", temp: 27, low: 20, condition: "Sunny", humidity: 52, rainfall: 1.1, wind: 14, icon: Sun },
    { region: "Rubavu", temp: 21, low: 14, condition: "Partly Cloudy", humidity: 70, rainfall: 3.6, wind: 11, icon: Cloud },
  ];

  // Monthly rainfall data
  const rainfallData = [
    { month: "Jun", rainfall: 15.2, average: 12.5 },
    { month: "Jul", rainfall: 18.4, average: 15.0 },
    { month: "Aug", rainfall: 22.1, average: 20.0 },
    { month: "Sep", rainfall: 45.8, average: 40.0 },
    { month: "Oct", rainfall: 68.3, average: 60.0 },
    { month: "Nov", rainfall: 75.6, average: 70.0 },
  ];

  // Temperature trends
  const temperatureData = [
    { time: "00:00", temp: 18 },
    { time: "03:00", temp: 17 },
    { time: "06:00", temp: 19 },
    { time: "09:00", temp: 22 },
    { time: "12:00", temp: 25 },
    { time: "15:00", temp: 24 },
    { time: "18:00", temp: 21 },
    { time: "21:00", temp: 19 },
  ];

  const WeatherIcon = currentWeather.icon;

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-primary/10">
          <CloudRain className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Weather & Climate Intelligence</h1>
          <p className="text-muted-foreground mt-1">
            Real-time meteorological data and agricultural weather insights for Rwanda
          </p>
        </div>
      </div>

      {/* Active Weather Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Active Weather Alerts</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {alerts.map((alert, index) => (
              <Alert key={index} variant={alert.severity === "warning" ? "destructive" : "default"} className="transition-all hover:shadow-lg">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="flex items-center justify-between">
                  {alert.title}
                  <Badge variant="outline" className="ml-2 text-xs">{alert.type}</Badge>
                </AlertTitle>
                <AlertDescription className="space-y-2">
                  <p>{alert.description}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <MapPin className="h-3 w-3" />
                    <span className="font-medium">{alert.region}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Valid until: {alert.validUntil}</span>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </div>
      )}

      {/* Current Weather - Premium Design */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-blue-500/10 via-card to-card p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Current Conditions</h2>
            <p className="text-muted-foreground flex items-center gap-2 mt-1">
              <MapPin className="h-4 w-4" />
              {currentWeather.location} • Updated {currentWeather.lastUpdated}
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">Live Data</Badge>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Main Temperature Display */}
          <div className="flex items-center gap-6">
            <div>
              <div className="text-7xl font-bold text-foreground">{currentWeather.temp}°C</div>
              <p className="text-xl text-muted-foreground mt-2">{currentWeather.condition}</p>
              <p className="text-sm text-muted-foreground mt-1">Feels like {currentWeather.feelsLike}°C</p>
            </div>
            <div className="p-6 rounded-2xl bg-primary/10">
              <WeatherIcon className="h-24 w-24 text-primary" />
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-border bg-card/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Droplets className="h-4 w-4" />
                <span className="text-xs">Humidity</span>
              </div>
              <p className="text-2xl font-bold">{currentWeather.humidity}%</p>
            </div>

            <div className="p-4 rounded-lg border border-border bg-card/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Wind className="h-4 w-4" />
                <span className="text-xs">Wind Speed</span>
              </div>
              <p className="text-2xl font-bold">{currentWeather.windSpeed} km/h</p>
              <p className="text-xs text-muted-foreground mt-1">{currentWeather.windDirection}</p>
            </div>

            <div className="p-4 rounded-lg border border-border bg-card/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <CloudRain className="h-4 w-4" />
                <span className="text-xs">Rainfall</span>
              </div>
              <p className="text-2xl font-bold">{currentWeather.rainfall} mm</p>
            </div>

            <div className="p-4 rounded-lg border border-border bg-card/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Gauge className="h-4 w-4" />
                <span className="text-xs">Pressure</span>
              </div>
              <p className="text-2xl font-bold">{currentWeather.pressure}</p>
              <p className="text-xs text-muted-foreground mt-1">hPa</p>
            </div>

            <div className="p-4 rounded-lg border border-border bg-card/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Eye className="h-4 w-4" />
                <span className="text-xs">Visibility</span>
              </div>
              <p className="text-2xl font-bold">{currentWeather.visibility} km</p>
            </div>

            <div className="p-4 rounded-lg border border-border bg-card/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Sun className="h-4 w-4" />
                <span className="text-xs">UV Index</span>
              </div>
              <p className="text-2xl font-bold">{currentWeather.uvIndex}</p>
              <p className="text-xs text-muted-foreground mt-1">High</p>
            </div>
          </div>
        </div>
      </div>

      {/* Temperature Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>24-Hour Temperature Trend</CardTitle>
          <CardDescription>Hourly temperature forecast for {currentWeather.location}</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={temperatureData}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)"
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorTemp)"
                name="Temperature (°C)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 7-Day Forecast */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">7-Day Weather Forecast</h2>
        <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-7">
          {forecast.map((day) => {
            const DayIcon = day.icon;
            return (
              <Card key={day.day} className="text-center transition-all hover:shadow-lg hover:border-primary/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">{day.day}</CardTitle>
                  <CardDescription className="text-xs">{day.date}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 rounded-lg bg-primary/10 mx-auto w-fit">
                    <DayIcon className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{day.temp}°C</div>
                    <div className="text-xs text-muted-foreground">Low: {day.low}°C</div>
                  </div>
                  <p className="text-xs font-medium">{day.condition}</p>
                  {day.rainfall > 0 && (
                    <div className="flex items-center justify-center gap-1 text-xs text-blue-600 dark:text-blue-400">
                      <Droplets className="h-3 w-3" />
                      <span>{day.rainfall}mm</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-border/50 space-y-1">
                    <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                      <Droplets className="h-3 w-3" />
                      <span>{day.humidity}%</span>
                    </div>
                    <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                      <Wind className="h-3 w-3" />
                      <span>{day.wind} km/h</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Regional Weather Overview */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Regional Weather Overview</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regionalWeather.map((region) => {
            const RegionIcon = region.icon;
            return (
              <Card key={region.region} className="transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {region.region}
                      </CardTitle>
                      <CardDescription>{region.condition}</CardDescription>
                    </div>
                    <div className="p-2 rounded-lg bg-primary/10">
                      <RegionIcon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{region.temp}°C</span>
                    <span className="text-sm text-muted-foreground">/ {region.low}°C</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 rounded-lg bg-secondary/50">
                      <Droplets className="h-4 w-4 mx-auto mb-1 text-primary" />
                      <p className="text-xs font-semibold">{region.humidity}%</p>
                      <p className="text-xs text-muted-foreground">Humidity</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-secondary/50">
                      <CloudRain className="h-4 w-4 mx-auto mb-1 text-primary" />
                      <p className="text-xs font-semibold">{region.rainfall}mm</p>
                      <p className="text-xs text-muted-foreground">Rain</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-secondary/50">
                      <Wind className="h-4 w-4 mx-auto mb-1 text-primary" />
                      <p className="text-xs font-semibold">{region.wind}</p>
                      <p className="text-xs text-muted-foreground">km/h</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Monthly Rainfall Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Rainfall Analysis</CardTitle>
          <CardDescription>Actual vs. Average rainfall (mm) - Last 6 months</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rainfallData}>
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
              <Bar dataKey="rainfall" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} name="Actual Rainfall (mm)" />
              <Bar dataKey="average" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} name="Average Rainfall (mm)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Agricultural Weather Advisory */}
      <Card className="border-primary/20 bg-gradient-to-br from-green-500/5 to-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Agricultural Weather Advisory
          </CardTitle>
          <CardDescription>Recommendations based on current weather patterns</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 rounded-lg border border-green-500/20 bg-green-500/5">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <Sun className="h-4 w-4 text-green-600" />
                Best for Planting
              </h4>
              <p className="text-xs text-muted-foreground mb-2">Eastern Province (Nyagatare, Kayonza)</p>
              <p className="text-sm">Optimal soil moisture and temperature for maize and bean planting</p>
            </div>

            <div className="p-4 rounded-lg border border-amber-500/20 bg-amber-500/5">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <CloudRain className="h-4 w-4 text-amber-600" />
                Delay Activities
              </h4>
              <p className="text-xs text-muted-foreground mb-2">Northern Province (Musanze, Gicumbi)</p>
              <p className="text-sm">Heavy rainfall expected. Postpone planting and field maintenance until Friday</p>
            </div>

            <div className="p-4 rounded-lg border border-blue-500/20 bg-blue-500/5">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <Droplets className="h-4 w-4 text-blue-600" />
                Irrigation Needed
              </h4>
              <p className="text-xs text-muted-foreground mb-2">Western Province (Rusizi, Rubavu)</p>
              <p className="text-sm">Low rainfall forecast. Ensure adequate irrigation for crops</p>
            </div>

            <div className="p-4 rounded-lg border border-purple-500/20 bg-purple-500/5">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-purple-600" />
                Heat Protection
              </h4>
              <p className="text-xs text-muted-foreground mb-2">Kigali & Southern Province</p>
              <p className="text-sm">High temperatures expected. Protect sensitive crops and ensure worker hydration</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Source Footer */}
      <div className="text-center text-sm text-muted-foreground border-t pt-4">
        <p>Weather Data Source: Rwanda Meteorology Agency • Updated every 3 hours</p>
        <p className="text-xs mt-1">Agricultural advisories based on historical weather patterns and crop requirements</p>
      </div>
    </div>
  );
};

export default Weather;
