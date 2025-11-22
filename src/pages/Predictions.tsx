import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { LineChart, Line, BarChart, Bar, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area } from "recharts";
import { useState } from "react";
import { Calculator, TrendingUp, MapPin, Calendar, Droplets, Thermometer, Sprout, DollarSign, AlertCircle, CheckCircle2, Sparkles, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

const Predictions = () => {
  // User input state
  const [location, setLocation] = useState("kigali");
  const [cropType, setCropType] = useState("maize");
  const [farmSize, setFarmSize] = useState("2.5");
  const [soilQuality, setSoilQuality] = useState("good");
  const [rainfall, setRainfall] = useState("800");
  const [temperature, setTemperature] = useState("24");
  const [fertilizerUse, setFertilizerUse] = useState("yes");
  const [pestControl, setPestControl] = useState("yes");
  const [plantingMonth, setPlantingMonth] = useState("september");

  // Prediction results state
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const locations = [
    { value: "kigali", label: "Kigali" },
    { value: "south", label: "South Province" },
    { value: "west", label: "West Province" },
    { value: "north", label: "North Province" },
    { value: "east", label: "East Province" },
  ];

  const crops = [
    { value: "maize", label: "Maize", baseYield: 4.0 },
    { value: "beans", label: "Beans", baseYield: 1.8 },
    { value: "rice", label: "Rice", baseYield: 5.0 },
    { value: "cassava", label: "Cassava", baseYield: 12.0 },
  ];

  const soilTypes = [
    { value: "excellent", label: "Excellent", multiplier: 1.2 },
    { value: "good", label: "Good", multiplier: 1.1 },
    { value: "average", label: "Average", multiplier: 1.0 },
    { value: "poor", label: "Poor", multiplier: 0.85 },
  ];

  const months = [
    { value: "september", label: "September" },
    { value: "october", label: "October" },
    { value: "november", label: "November" },
    { value: "december", label: "December" },
  ];

  // Calculate prediction based on user inputs
  const calculatePrediction = () => {
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const selectedCrop = crops.find(c => c.value === cropType);
      const selectedSoil = soilTypes.find(s => s.value === soilQuality);

      if (!selectedCrop || !selectedSoil) return;

      let baseYield = selectedCrop.baseYield;

      // Apply soil quality multiplier
      baseYield *= selectedSoil.multiplier;

      // Apply rainfall factor
      const rainfallValue = parseFloat(rainfall);
      if (rainfallValue > 900) baseYield *= 1.15;
      else if (rainfallValue > 700) baseYield *= 1.1;
      else if (rainfallValue < 500) baseYield *= 0.85;

      // Apply temperature factor
      const tempValue = parseFloat(temperature);
      if (tempValue >= 22 && tempValue <= 26) baseYield *= 1.05;
      else if (tempValue < 18 || tempValue > 30) baseYield *= 0.9;

      // Apply fertilizer bonus
      if (fertilizerUse === "yes") baseYield *= 1.15;

      // Apply pest control bonus
      if (pestControl === "yes") baseYield *= 1.08;

      // Location factor
      const locationFactors: Record<string, number> = {
        kigali: 1.0,
        south: 1.05,
        west: 1.02,
        north: 1.08,
        east: 1.12,
      };
      baseYield *= locationFactors[location] || 1.0;

      const predictedYield = Math.round(baseYield * 100) / 100;
      const farmSizeNum = parseFloat(farmSize);
      const totalProduction = Math.round(predictedYield * farmSizeNum * 100) / 100;

      // Price estimates (RWF per kg)
      const prices: Record<string, number> = {
        maize: 450,
        beans: 730,
        rice: 890,
        cassava: 295,
      };

      const pricePerKg = prices[cropType] || 400;
      const estimatedRevenue = Math.round(totalProduction * 1000 * pricePerKg);

      // Costs estimation (RWF per hectare)
      const baseCostPerHa = 250000;
      const totalCosts = Math.round(baseCostPerHa * farmSizeNum);
      const netProfit = estimatedRevenue - totalCosts;
      const roi = Math.round((netProfit / totalCosts) * 100);

      // Generate recommendations
      const recommendations = generateRecommendations(
        cropType,
        rainfallValue,
        tempValue,
        soilQuality,
        fertilizerUse,
        pestControl
      );

      setPrediction({
        yield: predictedYield,
        totalProduction,
        revenue: estimatedRevenue,
        costs: totalCosts,
        profit: netProfit,
        roi,
        confidence: calculateConfidence(
          rainfallValue,
          tempValue,
          soilQuality,
          fertilizerUse,
          pestControl
        ),
        recommendations,
        monthlyForecast: generateMonthlyForecast(predictedYield),
      });

      setLoading(false);
    }, 1500);
  };

  const calculateConfidence = (
    rainfall: number,
    temp: number,
    soil: string,
    fertilizer: string,
    pest: string
  ): number => {
    let confidence = 70;

    if (rainfall >= 700 && rainfall <= 1000) confidence += 10;
    if (temp >= 22 && temp <= 26) confidence += 8;
    if (soil === "excellent" || soil === "good") confidence += 7;
    if (fertilizer === "yes") confidence += 3;
    if (pest === "yes") confidence += 2;

    return Math.min(confidence, 95);
  };

  const generateRecommendations = (
    crop: string,
    rainfall: number,
    temp: number,
    soil: string,
    fertilizer: string,
    pest: string
  ): string[] => {
    const recs: string[] = [];

    if (rainfall < 600) {
      recs.push("⚠️ Rainfall is below optimal. Consider irrigation systems to supplement water needs.");
    } else if (rainfall > 1000) {
      recs.push("💧 High rainfall expected. Ensure proper drainage to prevent waterlogging.");
    } else {
      recs.push("✅ Rainfall levels are optimal for " + crop + " cultivation.");
    }

    if (temp < 20 || temp > 28) {
      recs.push("🌡️ Temperature is outside ideal range. Monitor crop stress and adjust planting schedule.");
    }

    if (soil === "poor" || soil === "average") {
      recs.push("🌱 Soil quality can be improved. Apply organic compost 2-3 weeks before planting.");
    }

    if (fertilizer === "no") {
      recs.push("💊 Consider using fertilizers. Nitrogen-rich fertilizers can boost yields by 15-20%.");
    } else {
      recs.push("✅ Apply fertilizers at recommended rates: Planting (50%), Mid-season (30%), Late-season (20%).");
    }

    if (pest === "no") {
      recs.push("🐛 Implement integrated pest management (IPM) to protect your crop investment.");
    }

    recs.push("📅 Optimal harvesting time: 90-120 days after planting for " + crop + ".");

    return recs.slice(0, 6);
  };

  const generateMonthlyForecast = (predictedYield: number): any[] => {
    return [
      { month: "Month 1", yield: predictedYield * 0.1, stage: "Germination" },
      { month: "Month 2", yield: predictedYield * 0.3, stage: "Vegetative" },
      { month: "Month 3", yield: predictedYield * 0.6, stage: "Flowering" },
      { month: "Month 4", yield: predictedYield * 0.95, stage: "Maturation" },
      { month: "Harvest", yield: predictedYield, stage: "Ready" },
    ];
  };

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
          <Calculator className="h-8 w-8 text-primary" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground">Crop Yield Prediction Calculator</h1>
          <p className="text-muted-foreground mt-1">
            Enter your farm details below to get personalized yield predictions and recommendations
          </p>
        </div>
        {prediction && (
          <Badge variant="default" className="text-sm px-4 py-2">
            <Sparkles className="h-4 w-4 mr-2" />
            Prediction Ready
          </Badge>
        )}
      </div>

      {/* User Input Form */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Farm Data Input
          </CardTitle>
          <CardDescription>
            Fill in your farm information for accurate yield predictions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Location
              </Label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger id="location">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc.value} value={loc.value}>
                      {loc.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Crop Type */}
            <div className="space-y-2">
              <Label htmlFor="crop" className="flex items-center gap-2">
                <Sprout className="h-4 w-4" />
                Crop Type
              </Label>
              <Select value={cropType} onValueChange={setCropType}>
                <SelectTrigger id="crop">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {crops.map((crop) => (
                    <SelectItem key={crop.value} value={crop.value}>
                      {crop.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Farm Size */}
            <div className="space-y-2">
              <Label htmlFor="farmSize">Farm Size (hectares)</Label>
              <Input
                id="farmSize"
                type="number"
                step="0.1"
                value={farmSize}
                onChange={(e) => setFarmSize(e.target.value)}
                placeholder="e.g., 2.5"
              />
            </div>

            {/* Soil Quality */}
            <div className="space-y-2">
              <Label htmlFor="soil">Soil Quality</Label>
              <Select value={soilQuality} onValueChange={setSoilQuality}>
                <SelectTrigger id="soil">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {soilTypes.map((soil) => (
                    <SelectItem key={soil.value} value={soil.value}>
                      {soil.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Expected Rainfall */}
            <div className="space-y-2">
              <Label htmlFor="rainfall" className="flex items-center gap-2">
                <Droplets className="h-4 w-4" />
                Expected Rainfall (mm)
              </Label>
              <Input
                id="rainfall"
                type="number"
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value)}
                placeholder="e.g., 800"
              />
            </div>

            {/* Average Temperature */}
            <div className="space-y-2">
              <Label htmlFor="temperature" className="flex items-center gap-2">
                <Thermometer className="h-4 w-4" />
                Avg Temperature (°C)
              </Label>
              <Input
                id="temperature"
                type="number"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                placeholder="e.g., 24"
              />
            </div>

            {/* Fertilizer Use */}
            <div className="space-y-2">
              <Label htmlFor="fertilizer">Fertilizer Use</Label>
              <Select value={fertilizerUse} onValueChange={setFertilizerUse}>
                <SelectTrigger id="fertilizer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes - Will use fertilizers</SelectItem>
                  <SelectItem value="no">No - Organic only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Pest Control */}
            <div className="space-y-2">
              <Label htmlFor="pest">Pest Control</Label>
              <Select value={pestControl} onValueChange={setPestControl}>
                <SelectTrigger id="pest">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes - Will implement</SelectItem>
                  <SelectItem value="no">No - Not planned</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Planting Month */}
            <div className="space-y-2">
              <Label htmlFor="month" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Planting Month
              </Label>
              <Select value={plantingMonth} onValueChange={setPlantingMonth}>
                <SelectTrigger id="month">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex justify-end">
            <Button
              size="lg"
              onClick={calculatePrediction}
              disabled={loading}
              className="gap-2"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Calculating...
                </>
              ) : (
                <>
                  <Calculator className="h-4 w-4" />
                  Calculate Prediction
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Prediction Results */}
      {prediction && (
        <>
          {/* Key Metrics */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="relative overflow-hidden border-2 bg-gradient-to-br from-green-500/10 via-card to-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Predicted Yield</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-foreground">{prediction.yield} t/ha</div>
                <p className="text-xs text-muted-foreground mt-2">Per hectare yield</p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-2 bg-gradient-to-br from-blue-500/10 via-card to-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Total Production</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-foreground">{prediction.totalProduction} t</div>
                <p className="text-xs text-muted-foreground mt-2">For {farmSize} hectares</p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-2 bg-gradient-to-br from-amber-500/10 via-card to-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Estimated Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-foreground">{(prediction.revenue / 1000000).toFixed(2)}M</div>
                <p className="text-xs text-muted-foreground mt-2">RWF at current prices</p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-2 bg-gradient-to-br from-purple-500/10 via-card to-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Net Profit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-foreground">{(prediction.profit / 1000000).toFixed(2)}M</div>
                <p className="text-xs text-muted-foreground mt-2">ROI: {prediction.roi}%</p>
              </CardContent>
            </Card>
          </div>

          {/* Confidence Score */}
          <Alert className="border-2">
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription className="flex items-center justify-between">
              <span className="font-medium">
                Prediction Confidence: {prediction.confidence}% • Based on your input data and historical patterns
              </span>
              <Badge variant={prediction.confidence >= 85 ? "default" : "secondary"}>
                {prediction.confidence >= 85 ? "High Confidence" : "Moderate Confidence"}
              </Badge>
            </AlertDescription>
          </Alert>

          {/* Growth Forecast Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Growth Forecast (From Planting to Harvest)
              </CardTitle>
              <CardDescription>
                Expected yield development throughout the growing season
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={prediction.monthlyForecast}>
                  <defs>
                    <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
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
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="yield"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#yieldGrad)"
                    name="Yield (t/ha)"
                  />
                  <Bar dataKey="yield" fill="hsl(var(--primary))" opacity={0.3} name="Growth Stage" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Financial Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Financial Breakdown
              </CardTitle>
              <CardDescription>
                Estimated costs, revenue, and profitability for your farm
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Costs</p>
                    <p className="text-2xl font-bold">{(prediction.costs / 1000000).toFixed(2)}M RWF</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="text-sm text-muted-foreground">Expected Revenue</p>
                    <p className="text-2xl font-bold text-green-600">{(prediction.revenue / 1000000).toFixed(2)}M RWF</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border bg-primary/5">
                  <div>
                    <p className="text-sm text-muted-foreground">Net Profit</p>
                    <p className="text-3xl font-bold text-primary">{(prediction.profit / 1000000).toFixed(2)}M RWF</p>
                    <p className="text-xs text-muted-foreground mt-1">Return on Investment: {prediction.roi}%</p>
                  </div>
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Personalized Recommendations
              </CardTitle>
              <CardDescription>
                Action items to maximize your yield based on your farm conditions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {prediction.recommendations.map((rec: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg border hover:border-primary/50 transition-colors"
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Info Footer */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Note:</strong> These predictions are estimates based on the input data provided and historical patterns.
              Actual yields may vary due to unforeseen weather events, pest outbreaks, or other factors.
              Always consult with local agricultural extension services for best practices.
            </AlertDescription>
          </Alert>
        </>
      )}

      {/* Instructions when no prediction */}
      {!prediction && (
        <Card className="border-dashed border-2">
          <CardContent className="pt-12 pb-12 text-center">
            <Calculator className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Ready to Predict Your Harvest?</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Fill in your farm details above and click "Calculate Prediction" to get personalized yield forecasts and recommendations
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>Free to use</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>Instant results</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span>Data-driven</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Predictions;
