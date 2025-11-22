import { TrendingUp, Users, Wheat, DollarSign, BarChart3, TrendingDown, MapPin, Calendar, Sprout, Leaf, Droplet, Shield } from "lucide-react";
import StatCard from "@/components/StatCard";
import ChartCard from "@/components/ChartCard";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, ComposedChart, Legend, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, ZAxis, ReferenceLine, ReferenceArea
} from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-agriculture.jpg";

const Dashboard = () => {
  const productionData = [
    { month: "Jan", value: 2400 },
    { month: "Feb", value: 2800 },
    { month: "Mar", value: 3200 },
    { month: "Apr", value: 3600 },
    { month: "May", value: 4200 },
    { month: "Jun", value: 4800 },
  ];

  const cropDistribution = [
    { name: "Maize", value: 35, color: "hsl(var(--chart-1))" },
    { name: "Beans", value: 25, color: "hsl(var(--chart-2))" },
    { name: "Rice", value: 20, color: "hsl(var(--chart-3))" },
    { name: "Cassava", value: 12, color: "hsl(var(--chart-4))" },
    { name: "Others", value: 8, color: "hsl(var(--chart-5))" },
  ];

  const districtYields = [
    { district: "Kigali", yield: 4.2 },
    { district: "Huye", yield: 3.8 },
    { district: "Musanze", yield: 4.5 },
    { district: "Rusizi", yield: 3.2 },
    { district: "Rubavu", yield: 3.9 },
  ];

  const seasonalTrends = [
    { season: "Season A 2024", maize: 52000, beans: 38000, rice: 45000, cassava: 32000 },
    { season: "Season B 2024", maize: 58000, beans: 42000, rice: 48000, cassava: 35000 },
    { season: "Season C 2024", maize: 64000, beans: 47000, rice: 52000, cassava: 38000 },
    { season: "Season A 2025", maize: 70000, beans: 51000, rice: 56000, cassava: 41000 },
  ];

  const cropPerformance = [
    { crop: "Maize", production: 85, quality: 92, marketDemand: 88, sustainability: 78 },
    { crop: "Beans", production: 78, quality: 85, marketDemand: 82, sustainability: 88 },
    { crop: "Rice", production: 82, quality: 88, marketDemand: 90, sustainability: 75 },
    { crop: "Cassava", production: 72, quality: 80, marketDemand: 75, sustainability: 92 },
  ];

  const topFarmers = [
    { rank: 1, name: "Jean Mukasa", district: "Musanze", yield: "5.2 t/ha", crops: "Maize, Beans", performance: 95 },
    { rank: 2, name: "Marie Uwase", district: "Huye", yield: "4.9 t/ha", crops: "Rice, Vegetables", performance: 92 },
    { rank: 3, name: "Patrick Nkusi", district: "Kigali", yield: "4.7 t/ha", crops: "Maize, Cassava", performance: 90 },
    { rank: 4, name: "Grace Ingabire", district: "Nyagatare", yield: "4.6 t/ha", crops: "Beans, Maize", performance: 88 },
    { rank: 5, name: "Joseph Habimana", district: "Rubavu", yield: "4.5 t/ha", crops: "Vegetables, Rice", performance: 87 },
  ];

  const districtComparison = [
    {
      district: "Kigali",
      production: 45200,
      farmers: 12450,
      avgYield: 4.2,
      area: 10800,
      trend: "up",
      growth: "+12%"
    },
    {
      district: "Huye",
      production: 62400,
      farmers: 18900,
      avgYield: 3.8,
      area: 16400,
      trend: "up",
      growth: "+8%"
    },
    {
      district: "Musanze",
      production: 58900,
      farmers: 15600,
      avgYield: 4.5,
      area: 13100,
      trend: "up",
      growth: "+15%"
    },
    {
      district: "Rusizi",
      production: 52300,
      farmers: 21200,
      avgYield: 3.2,
      area: 16300,
      trend: "down",
      growth: "-3%"
    },
    {
      district: "Rubavu",
      production: 48700,
      farmers: 14800,
      avgYield: 3.9,
      area: 12500,
      trend: "up",
      growth: "+6%"
    },
    {
      district: "Nyagatare",
      production: 72100,
      farmers: 24600,
      avgYield: 3.5,
      area: 20600,
      trend: "up",
      growth: "+10%"
    },
  ];

  const marketPrices = [
    { month: "May", maize: 420, beans: 680, rice: 850 },
    { month: "Jun", maize: 435, beans: 695, rice: 865 },
    { month: "Jul", maize: 445, beans: 710, rice: 880 },
    { month: "Aug", maize: 450, beans: 720, rice: 895 },
    { month: "Sep", maize: 448, beans: 715, rice: 890 },
    { month: "Oct", maize: 455, beans: 725, rice: 900 },
  ];

  // AHS 2024 Data
  const ahsHeadship = [
    { name: "Male-headed", value: 74.3, color: "hsl(var(--chart-1))" },
    { name: "Female-headed", value: 25.7, color: "hsl(var(--chart-2))" },
  ];

  const ahsPopulation = [
    { name: "Male", value: 48.3, color: "hsl(var(--chart-3))" },
    { name: "Female", value: 51.7, color: "hsl(var(--chart-4))" },
  ];

  const ahsLivelihood = [
    { category: "Agriculture Main", value: 88.4 },
    { category: "Non-Ag Main (Ag Supp)", value: 11.6 },
  ];

  const ahsLaborForce = [
    { name: "Youth (16-30)", value: 30.7, color: "hsl(var(--chart-5))" },
    { name: "Adults (31+)", value: 69.3, color: "hsl(var(--primary))" },
  ];

  // AHS 2024 Crop Data
  const ahsStapleCrops = [
    { crop: "Beans", seasonA: 89.8, seasonB: 83.3 },
    { crop: "Maize", seasonA: 80.8, seasonB: 42.4 },
    { crop: "Cassava", seasonA: 49.6, seasonB: 52.8 },
    { crop: "Banana", seasonA: 70.6, seasonB: 73.9 },
    { crop: "Swt Potato", seasonA: 45.9, seasonB: 52.3 },
    { crop: "Irish Potato", seasonA: 15.1, seasonB: 13.8 },
  ];

  const ahsVegetables = [
    { type: "Eggplant", seasonA: 39.8, seasonB: 30.6, seasonC: 16.6 },
    { type: "Tomato", seasonA: 21.0, seasonB: 24.9, seasonC: 41.8 },
    { type: "Cabbage", seasonA: 20.6, seasonB: 20.1, seasonC: 19.2 },
    { type: "Amaranth", seasonA: 9.1, seasonB: 9.8, seasonC: 20.8 },
  ];

  const ahsFruits = [
    { province: "Kigali", avocado: 92.7, mango: 67.1, papaya: 38.3 },
    { province: "South", avocado: 83.0, mango: 42.8, papaya: 28.4 },
    { province: "West", avocado: 74.1, mango: 36.6, papaya: 15.2 },
    { province: "North", avocado: 79.0, mango: 26.0, papaya: 17.5 },
    { province: "East", avocado: 79.0, mango: 55.0, papaya: 46.0 },
  ];

  // AHS 2024 - Agricultural Extension Services Data
  const ahsExtensionServices = [
    { service: "Improved Practices", value: 39.3 },
    { service: "Fertilizer Application", value: 26.5 },
    { service: "Erosion Control", value: 23.6 },
    { service: "Financial Literacy", value: 19.1 },
    { service: "Nutrition & Food Security", value: 17.7 },
    { service: "Smart Nkunganire System", value: 16.6 },
  ];

  const ahsExtensionByProvince = [
    { province: "Kigali", households: 57.6 },
    { province: "South", households: 66.0 },
    { province: "West", households: 64.1 },
    { province: "North", households: 68.2 },
    { province: "East", households: 69.9 },
  ];

  const ahsExtensionSources = [
    { source: "Media & Communication", value: 22.5, color: "hsl(var(--chart-1))" },
    { source: "Government Officials", value: 22.1, color: "hsl(var(--chart-2))" },
    { source: "Community Meetings", value: 19.8, color: "hsl(var(--chart-3))" },
    { source: "Farmer Field Schools", value: 7.2, color: "hsl(var(--chart-4))" },
    { source: "NGOs/Private Companies", value: 6.9, color: "hsl(var(--chart-5))" },
  ];

  const ahsExtensionByGender = [
    { category: "Household Head (Male)", value: 68.7 },
    { category: "Household Head (Female)", value: 62.4 },
    { category: "HH Members (Male)", value: 52.0 },
    { category: "HH Members (Female)", value: 49.7 },
  ];

  const ahsExtensionDetailed = [
    { service: "Improved cropping practices", male: 41.2, female: 33.9 },
    { service: "Fertilizers application", male: 27.5, female: 23.7 },
    { service: "Erosion control measures", male: 25.5, female: 18.0 },
    { service: "Financially literacy", male: 19.9, female: 16.8 },
    { service: "Nutrition and food security", male: 19.0, female: 13.8 },
    { service: "Smart Nkunganire program", male: 17.9, female: 12.6 },
    { service: "Integrated pest management", male: 14.8, female: 10.7 },
    { service: "Post-harvest handling", male: 12.0, female: 7.6 },
    { service: "Horticulture skills", male: 12.3, female: 8.8 },
    { service: "Veterinary services", male: 11.7, female: 7.6 },
  ];

  // AHS 2024 - Agricultural Inputs Usage Data (Table 19)
  const ahsInputsNational = [
    { category: "Rwanda", improvedSeeds: 64.6, organicFert: 94.0, inorganicFert: 66.5, pesticide: 42.1 },
    { category: "Urban", improvedSeeds: 66.2, organicFert: 89.0, inorganicFert: 65.1, pesticide: 41.5 },
    { category: "Rural", improvedSeeds: 64.4, organicFert: 94.7, inorganicFert: 66.7, pesticide: 42.2 },
  ];

  const ahsInputsByProvince = [
    { province: "Kigali", improvedSeeds: 66.6, organicFert: 93.3, inorganicFert: 40.4, pesticide: 37.8 },
    { province: "South", improvedSeeds: 63.4, organicFert: 96.3, inorganicFert: 58.7, pesticide: 48.8 },
    { province: "West", improvedSeeds: 55.6, organicFert: 95.7, inorganicFert: 74.5, pesticide: 38.9 },
    { province: "North", improvedSeeds: 65.3, organicFert: 97.8, inorganicFert: 72.6, pesticide: 56.6 },
    { province: "East", improvedSeeds: 71.2, organicFert: 88.7, inorganicFert: 65.8, pesticide: 30.2 },
  ];

  const ahsInputsByGender = [
    { gender: "Male-headed", improvedSeeds: 69.7, organicFert: 94.8, inorganicFert: 72.0, pesticide: 46.7 },
    { gender: "Female-headed", improvedSeeds: 50.1, organicFert: 91.7, inorganicFert: 50.7, pesticide: 28.9 },
  ];

  const ahsInputsByQuintile = [
    { quintile: "Q1 (Poorest)", improvedSeeds: 55.6, organicFert: 92.3, inorganicFert: 61.0, pesticide: 30.8 },
    { quintile: "Q2", improvedSeeds: 62.7, organicFert: 92.6, inorganicFert: 61.8, pesticide: 41.4 },
    { quintile: "Q3", improvedSeeds: 67.2, organicFert: 95.2, inorganicFert: 66.9, pesticide: 40.4 },
    { quintile: "Q4", improvedSeeds: 67.3, organicFert: 95.2, inorganicFert: 70.7, pesticide: 46.4 },
    { quintile: "Q5 (Richest)", improvedSeeds: 68.1, organicFert: 93.7, inorganicFert: 71.2, pesticide: 50.9 },
  ];

  const ahsInputsDetailedTable = [
    { category: "Rwanda", type: "National", improvedSeeds: 64.6, organicFert: 94.0, inorganicFert: 66.5, pesticide: 42.1, households: 2158 },
    { category: "Urban", type: "Area", improvedSeeds: 66.2, organicFert: 89.0, inorganicFert: 65.1, pesticide: 41.5, households: 244 },
    { category: "Rural", type: "Area", improvedSeeds: 64.4, organicFert: 94.7, inorganicFert: 66.7, pesticide: 42.2, households: 1914 },
    { category: "Kigali", type: "Province", improvedSeeds: 66.6, organicFert: 93.3, inorganicFert: 40.4, pesticide: 37.8, households: 37 },
    { category: "South", type: "Province", improvedSeeds: 63.4, organicFert: 96.3, inorganicFert: 58.7, pesticide: 48.8, households: 590 },
    { category: "West", type: "Province", improvedSeeds: 55.6, organicFert: 95.7, inorganicFert: 74.5, pesticide: 38.9, households: 452 },
    { category: "North", type: "Province", improvedSeeds: 65.3, organicFert: 97.8, inorganicFert: 72.6, pesticide: 56.6, households: 400 },
    { category: "East", type: "Province", improvedSeeds: 71.2, organicFert: 88.7, inorganicFert: 65.8, pesticide: 30.2, households: 680 },
    { category: "Male-headed", type: "HH Head Gender", improvedSeeds: 69.7, organicFert: 94.8, inorganicFert: 72.0, pesticide: 46.7, households: 1603 },
    { category: "Female-headed", type: "HH Head Gender", improvedSeeds: 50.1, organicFert: 91.7, inorganicFert: 50.7, pesticide: 28.9, households: 556 },
    { category: "Q1", type: "Wealth Quintile", improvedSeeds: 55.6, organicFert: 92.3, inorganicFert: 61.0, pesticide: 30.8, households: 327 },
    { category: "Q2", type: "Wealth Quintile", improvedSeeds: 62.7, organicFert: 92.6, inorganicFert: 61.8, pesticide: 41.4, households: 453 },
    { category: "Q3", type: "Wealth Quintile", improvedSeeds: 67.2, organicFert: 95.2, inorganicFert: 66.9, pesticide: 40.4, households: 524 },
    { category: "Q4", type: "Wealth Quintile", improvedSeeds: 67.3, organicFert: 95.2, inorganicFert: 70.7, pesticide: 46.4, households: 570 },
    { category: "Q5", type: "Wealth Quintile", improvedSeeds: 68.1, organicFert: 93.7, inorganicFert: 71.2, pesticide: 50.9, households: 285 },
  ];

  const correlationMatrix = [
    { metric: "Yield", yield: 1.00, rainfall: 0.82, temp: -0.35, soil: 0.78, fertilizer: 0.91 },
    { metric: "Rainfall", yield: 0.82, rainfall: 1.00, temp: -0.15, soil: 0.45, fertilizer: 0.68 },
    { metric: "Temperature", yield: -0.35, rainfall: -0.15, temp: 1.00, soil: -0.25, fertilizer: -0.42 },
    { metric: "Soil Quality", yield: 0.78, rainfall: 0.45, temp: -0.25, soil: 1.00, fertilizer: 0.72 },
    { metric: "Fertilizer", yield: 0.91, rainfall: 0.68, temp: -0.42, soil: 0.72, fertilizer: 1.00 },
  ];

  const productivityFactors = [
    { factor: "Soil Quality", positive: 85, negative: 15 },
    { factor: "Water Access", positive: 78, negative: 22 },
    { factor: "Fertilizer Use", positive: 92, negative: 8 },
    { factor: "Pest Control", positive: 68, negative: 32 },
    { factor: "Tech Adoption", positive: 55, negative: 45 },
    { factor: "Training", positive: 72, negative: 28 },
  ];

  const multiVariateAnalysis = [
    { district: "Kigali", production: 45, efficiency: 82, sustainability: 75, innovation: 88 },
    { district: "Huye", production: 62, efficiency: 78, sustainability: 85, innovation: 72 },
    { district: "Musanze", production: 59, efficiency: 88, sustainability: 68, innovation: 90 },
    { district: "Rusizi", production: 52, efficiency: 65, sustainability: 92, innovation: 58 },
    { district: "Rubavu", production: 49, efficiency: 72, sustainability: 78, innovation: 68 },
    { district: "Nyagatare", production: 72, efficiency: 70, sustainability: 62, innovation: 75 },
  ];

  const getCorrelationColor = (value: number) => {
    if (value > 0.7) return "hsl(var(--primary))";
    if (value > 0.3) return "hsl(var(--chart-2))";
    if (value > -0.3) return "hsl(var(--muted))";
    if (value > -0.7) return "hsl(var(--accent))";
    return "hsl(var(--destructive))";
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden h-[300px] bg-gradient-to-r from-primary/90 to-primary">
        <img
          src={heroImage}
          alt="Rwanda Agriculture"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
        />
        <div className="relative h-full flex flex-col justify-center px-8 md:px-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Agricultural Intelligence Platform
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Real-time data insights to empower Rwanda's agricultural sector with data-driven decisions
          </p>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Production"
          value="245K tons"
          change="+12% from last quarter"
          changeType="positive"
          icon={Wheat}
        />
        <StatCard
          title="Active Farmers"
          value="89,432"
          change="+5% from last month"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          title="Avg. Market Price"
          value="RWF 450/kg"
          change="-3% from last week"
          changeType="negative"
          icon={DollarSign}
        />
        <StatCard
          title="Crop Yield"
          value="4.2 tons/ha"
          change="+8% from last season"
          changeType="positive"
          icon={TrendingUp}
        />
      </div>

      {/* AHS 2024 Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Agricultural Household Survey (AHS) 2024 Findings</h2>

        {/* AHS Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Ag Households"
            value="2.2 Million"
            change="65.3% of Total Households"
            changeType="neutral"
            icon={Users}
          />
          <StatCard
            title="Ag Population"
            value="9.6 Million"
            change="Avg Size: 4.4 Persons"
            changeType="neutral"
            icon={Users}
          />
          <StatCard
            title="Ag Labor Force"
            value="3.6 Million"
            change="Adults Engaged in Ag"
            changeType="neutral"
            icon={Users}
          />
          <StatCard
            title="Youth in Ag"
            value="30.7%"
            change="of Ag Labor Force"
            changeType="neutral"
            icon={Users}
          />
        </div>

        {/* AHS Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard
            title="Household Demographics"
            description="Headship and Population Distribution (Source: AHS 2024)"
          >
            <div className="grid grid-cols-2 gap-4 h-full">
              <div className="h-full">
                <p className="text-center text-sm font-medium mb-2">Headship by Gender</p>
                <ResponsiveContainer width="100%" height="90%">
                  <PieChart>
                    <Pie
                      data={ahsHeadship}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {ahsHeadship.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)"
                      }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="h-full">
                <p className="text-center text-sm font-medium mb-2">Population by Gender</p>
                <ResponsiveContainer width="100%" height="90%">
                  <PieChart>
                    <Pie
                      data={ahsPopulation}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {ahsPopulation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)"
                      }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </ChartCard>

          <ChartCard
            title="Livelihood & Labor Structure"
            description="Economic Activity Profile (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsLivelihood} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="category" type="category" width={100} stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} name="Percentage (%)">
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* AHS 2024 Crop Production Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Crop Production & Horticulture (AHS 2024)</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ChartCard
              title="Staple Crop Seasonality"
              description="% of Households Growing (Season A vs B)"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ahsStapleCrops}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="crop" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }}
                  />
                  <Legend />
                  <Bar dataKey="seasonA" name="Season A" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="seasonB" name="Season B" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Vegetable Seasonality"
              description="Top Vegetables across Seasons A, B, C"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ahsVegetables}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="type" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="seasonA" name="Season A" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="seasonB" name="Season B" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  <Line type="monotone" dataKey="seasonC" name="Season C" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Fruit Production by Province"
              description="Top Fruits Distribution"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ahsFruits}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="province" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }}
                  />
                  <Legend />
                  <Bar dataKey="avocado" name="Avocado" fill="hsl(var(--chart-1))" stackId="a" />
                  <Bar dataKey="mango" name="Mango" fill="hsl(var(--chart-2))" stackId="a" />
                  <Bar dataKey="papaya" name="Papaya" fill="hsl(var(--chart-3))" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </div>

      {/* Production Overview Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Production Overview</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard
            title="Monthly Production Trends"
            description="Source: NISR SAS & CPI (Latest Release)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Cultivated Area by Crop Group — Updated"
            description="Source: NISR SAS & CPI (Latest Release)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cropDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="hsl(var(--primary))"
                  dataKey="value"
                >
                  {cropDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* Seasonal Analysis Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Seasonal Analysis</h2>
        <ChartCard
          title="Seasonal Crop Production in Rwanda — Updated Season B 2025"
          description="Source: NISR SAS & CPI (Latest Release)"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={seasonalTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="season" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)"
                }}
              />
              <Legend />
              <ReferenceArea x1="Season A 2024" x2="Season A 2024" fill="#dcfce7" fillOpacity={0.3} />
              <ReferenceArea x1="Season B 2024" x2="Season B 2024" fill="#fef9c3" fillOpacity={0.3} />
              <ReferenceArea x1="Season C 2024" x2="Season C 2024" fill="#e0f2fe" fillOpacity={0.3} />
              <ReferenceArea x1="Season A 2025" x2="Season A 2025" fill="#dcfce7" fillOpacity={0.3} />
              <Bar dataKey="maize" stackId="a" fill="hsl(var(--chart-1))" name="Maize" />
              <Bar dataKey="beans" stackId="a" fill="hsl(var(--chart-2))" name="Beans" />
              <Bar dataKey="rice" stackId="a" fill="hsl(var(--chart-3))" name="Rice" />
              <Bar dataKey="cassava" stackId="a" fill="hsl(var(--chart-4))" name="Cassava" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Agricultural Extension Services Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Agricultural Extension Services (AHS 2024)</h2>

        {/* Extension Services Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="HH Receiving Extension"
            value="67.1%"
            change="Rwanda National Average"
            changeType="neutral"
            icon={Users}
          />
          <StatCard
            title="Members Receiving Services"
            value="50.8%"
            change="7.72M Members"
            changeType="neutral"
            icon={Users}
          />
          <StatCard
            title="Top Service"
            value="39.3%"
            change="Improved Practices"
            changeType="positive"
            icon={Wheat}
          />
          <StatCard
            title="Gender Balance"
            value="52% Male"
            change="49.7% Female"
            changeType="neutral"
            icon={Users}
          />
        </div>

        {/* Extension Services Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard
            title="Top Extension Services Received"
            description="% of Agricultural Households (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsExtensionServices} layout="vertical" margin={{ left: 120 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="service"
                  type="category"
                  width={110}
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} name="Percentage (%)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Extension Service Sources"
            description="Where Agricultural Households Get Information (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ahsExtensionSources}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => {
                    const shortName = typeof name === 'string' && name.includes(' ') ? name.split(' ')[0] : name;
                    return `${shortName} ${(percent * 100).toFixed(0)}%`;
                  }}
                  outerRadius={80}
                  fill="hsl(var(--primary))"
                  dataKey="value"
                >
                  {ahsExtensionSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Extension by Province and Gender */}
        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard
            title="Extension Services by Province"
            description="% of Agricultural Households (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsExtensionByProvince}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="province" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Bar dataKey="households" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="% HH Receiving" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Extension Reach by Gender"
            description="% Receiving Services (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsExtensionByGender} layout="vertical" margin={{ left: 130 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="category"
                  type="category"
                  width={125}
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} name="Percentage (%)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Detailed Extension by Gender */}
        <ChartCard
          title="Extension Services by Household Head Gender"
          description="Top 10 Services by Male vs Female-Headed Households (Source: AHS 2024)"
        >
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={ahsExtensionDetailed} layout="vertical" margin={{ left: 140 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis
                dataKey="service"
                type="category"
                width={135}
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)"
                }}
              />
              <Legend />
              <Bar dataKey="male" fill="hsl(var(--chart-1))" name="Male-Headed HH" radius={[0, 4, 4, 0]} />
              <Bar dataKey="female" fill="hsl(var(--chart-2))" name="Female-Headed HH" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Agricultural Inputs Usage Section */}
      <div className="space-y-6">
        {/* Enhanced Section Header */}
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Sprout className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">Agricultural Inputs Usage</h2>
            <p className="text-muted-foreground mt-1">Comprehensive analysis of farming inputs adoption across Rwanda (AHS 2024)</p>
          </div>
        </div>

        {/* Premium Input Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-green-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-green-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Leaf className="h-4 w-4" />
                  Organic Fertilizer
                </p>
                <p className="text-4xl font-bold text-foreground">94.0%</p>
                <p className="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Most Used Input
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-500/20">
                <Leaf className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Widely adopted across all provinces</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-blue-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-blue-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Droplet className="h-4 w-4" />
                  Inorganic Fertilizer
                </p>
                <p className="text-4xl font-bold text-foreground">66.5%</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                  Rwanda Average
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-500/20">
                <Droplet className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Higher in West & North provinces</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-amber-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-amber-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Sprout className="h-4 w-4" />
                  Improved Seeds
                </p>
                <p className="text-4xl font-bold text-foreground">64.6%</p>
                <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                  National Usage
                </p>
              </div>
              <div className="p-3 rounded-lg bg-amber-500/20">
                <Sprout className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Highest adoption in East province (71.2%)</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-purple-500/10 via-card to-card p-6 transition-all hover:shadow-lg hover:border-purple-500/50">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Pesticides
                </p>
                <p className="text-4xl font-bold text-foreground">42.1%</p>
                <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
                  Agricultural HHs
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-500/20">
                <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">Strongest in North province (56.6%)</p>
            </div>
          </div>
        </div>

        {/* Input Usage Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard
            title="Input Usage by Province"
            description="% of Agricultural Households (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsInputsByProvince}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="province" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Legend />
                <Bar dataKey="improvedSeeds" fill="hsl(var(--chart-1))" name="Improved Seeds" />
                <Bar dataKey="organicFert" fill="hsl(var(--chart-2))" name="Organic Fertilizer" />
                <Bar dataKey="inorganicFert" fill="hsl(var(--chart-3))" name="Inorganic Fertilizer" />
                <Bar dataKey="pesticide" fill="hsl(var(--chart-4))" name="Pesticides" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Input Usage: Urban vs Rural"
            description="Comparison of Input Adoption (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsInputsNational} layout="vertical" margin={{ left: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="category"
                  type="category"
                  width={55}
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Legend />
                <Bar dataKey="improvedSeeds" fill="hsl(var(--chart-1))" name="Improved Seeds" />
                <Bar dataKey="organicFert" fill="hsl(var(--chart-2))" name="Organic Fertilizer" />
                <Bar dataKey="inorganicFert" fill="hsl(var(--chart-3))" name="Inorganic Fertilizer" />
                <Bar dataKey="pesticide" fill="hsl(var(--chart-4))" name="Pesticides" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Gender and Wealth Quintile Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard
            title="Input Usage by Household Head Gender"
            description="Male vs Female-Headed Households (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ahsInputsByGender} layout="vertical" margin={{ left: 100 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="gender"
                  type="category"
                  width={95}
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Legend />
                <Bar dataKey="improvedSeeds" fill="hsl(var(--chart-1))" name="Improved Seeds" />
                <Bar dataKey="organicFert" fill="hsl(var(--chart-2))" name="Organic Fertilizer" />
                <Bar dataKey="inorganicFert" fill="hsl(var(--chart-3))" name="Inorganic Fertilizer" />
                <Bar dataKey="pesticide" fill="hsl(var(--chart-4))" name="Pesticides" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Input Usage by Wealth Quintile"
            description="Distribution Across Economic Groups (Source: AHS 2024)"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ahsInputsByQuintile}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="quintile" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} angle={-20} textAnchor="end" height={60} />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="improvedSeeds" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Improved Seeds" />
                <Line type="monotone" dataKey="organicFert" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Organic Fertilizer" />
                <Line type="monotone" dataKey="inorganicFert" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Inorganic Fertilizer" />
                <Line type="monotone" dataKey="pesticide" stroke="hsl(var(--chart-4))" strokeWidth={2} name="Pesticides" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Comprehensive Inputs Table */}
        <div className="rounded-lg border border-border bg-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Agricultural Inputs Usage - Detailed Breakdown</h3>
            <p className="text-sm text-muted-foreground mt-1">Percentage of agricultural households using inputs by category (Source: AHS 2024, Table 19)</p>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[150px]">Category</TableHead>
                  <TableHead className="w-[120px]">Type</TableHead>
                  <TableHead className="text-right">Improved Seeds (%)</TableHead>
                  <TableHead className="text-right">Organic Fertilizer (%)</TableHead>
                  <TableHead className="text-right">Inorganic Fertilizer (%)</TableHead>
                  <TableHead className="text-right">Pesticides (%)</TableHead>
                  <TableHead className="text-right">HH Count (,000)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ahsInputsDetailedTable.map((row, index) => (
                  <TableRow key={index} className={row.type === "National" ? "bg-muted/30 font-semibold" : "hover:bg-muted/50"}>
                    <TableCell className="font-medium">{row.category}</TableCell>
                    <TableCell>
                      <Badge variant={row.type === "National" ? "default" : "secondary"}>
                        {row.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{row.improvedSeeds.toFixed(1)}</TableCell>
                    <TableCell className="text-right">{row.organicFert.toFixed(1)}</TableCell>
                    <TableCell className="text-right">{row.inorganicFert.toFixed(1)}</TableCell>
                    <TableCell className="text-right">{row.pesticide.toFixed(1)}</TableCell>
                    <TableCell className="text-right">{row.households.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>


      {/* Data Tables Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Detailed Analytics</h2>

        {/* District Comparison Table */}
        <div className="rounded-lg border border-border bg-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">District Performance Overview</h3>
            <p className="text-sm text-muted-foreground mt-1">Comprehensive comparison across all districts</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    District
                  </div>
                </TableHead>
                <TableHead>Production (tons)</TableHead>
                <TableHead>Active Farmers</TableHead>
                <TableHead>Avg Yield (t/ha)</TableHead>
                <TableHead>Area (ha)</TableHead>
                <TableHead>Growth</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {districtComparison.map((row) => (
                <TableRow key={row.district} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-medium">{row.district}</TableCell>
                  <TableCell>{row.production.toLocaleString()}</TableCell>
                  <TableCell>{row.farmers.toLocaleString()}</TableCell>
                  <TableCell>{row.avgYield}</TableCell>
                  <TableCell>{row.area.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={row.trend === "up" ? "default" : "destructive"}>
                      {row.growth}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Top Farmers Table */}
        <div className="rounded-lg border border-border bg-card">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Top Performing Farmers</h3>
            <p className="text-sm text-muted-foreground mt-1">Leading farmers by yield performance</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>Farmer Name</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Avg Yield</TableHead>
                <TableHead>Primary Crops</TableHead>
                <TableHead>Performance Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topFarmers.map((farmer) => (
                <TableRow key={farmer.rank} className="hover:bg-muted/50 transition-colors">
                  <TableCell>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 font-bold text-primary">
                      {farmer.rank}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{farmer.name}</TableCell>
                  <TableCell>{farmer.district}</TableCell>
                  <TableCell>{farmer.yield}</TableCell>
                  <TableCell className="text-muted-foreground">{farmer.crops}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-full max-w-[100px] h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${farmer.performance}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{farmer.performance}%</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
