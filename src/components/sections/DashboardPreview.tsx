"use client";

import React, { useState, useEffect, useMemo, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";
import { getAiTipAction } from "@/app/actions";
import { Lightbulb, LoaderCircle, Bolt, Car, Salad } from "lucide-react";
import { cn } from "@/lib/utils";

const chartConfig = {
  score: {
    label: "Score",
  },
  energy: {
    label: "Energy",
    color: "hsl(var(--chart-1))",
  },
  travel: {
    label: "Travel",
    color: "hsl(var(--chart-2))",
  },
  diet: {
    label: "Diet",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

export function DashboardPreview() {
  const [energy, setEnergy] = useState(50);
  const [travel, setTravel] = useState(50);
  const [diet, setDiet] = useState(50);
  const [preferences, setPreferences] = useState("");
  const [sustainabilityScore, setSustainabilityScore] = useState(0);
  const [aiTip, setAiTip] = useState("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const score = Math.round(100 - (energy + travel + diet) / 3);
    setSustainabilityScore(score);
  }, [energy, travel, diet]);

  const chartData = useMemo(() => {
    return [
      { name: "Energy", value: energy, fill: "var(--color-energy)" },
      { name: "Travel", value: travel, fill: "var(--color-travel)" },
      { name: "Diet", value: diet, fill: "var(--color-diet)" },
    ];
  }, [energy, travel, diet]);

  const handleGetTip = () => {
    startTransition(async () => {
      const result = await getAiTipAction({
        userScore: sustainabilityScore,
        userPreferences: preferences || "general sustainability",
      });
      setAiTip(result.tip);
    });
  };
  
  const getScoreColor = (score: number) => {
    if (score > 75) return "text-primary";
    if (score > 40) return "text-yellow-500";
    return "text-red-500";
  }

  return (
    <section id="dashboard" className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Preview Your Dashboard
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Interact with the controls to see your score change in real-time.
          </p>
        </div>
        <Card className="mt-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="lg:col-span-3 border-r">
              <CardHeader>
                <CardTitle>Your Sustainability Controls</CardTitle>
                <CardDescription>
                  Adjust the sliders to reflect your lifestyle habits. Lower consumption is better.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-8 p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Bolt className="h-5 w-5 text-primary" />
                    <Label htmlFor="energy" className="font-semibold">Energy Consumption</Label>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      id="energy"
                      value={[energy]}
                      onValueChange={(value) => setEnergy(value[0])}
                      max={100}
                      step={1}
                    />
                    <span className="w-12 text-right font-semibold text-lg">{energy}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Car className="h-5 w-5 text-primary" />
                    <Label htmlFor="travel" className="font-semibold">Travel Footprint</Label>
                  </div>
                  <div className="flex items-center gap-4">
                    <Slider
                      id="travel"
                      value={[travel]}
                      onValueChange={(value) => setTravel(value[0])}
                      max={100}
                      step={1}
                    />
                     <span className="w-12 text-right font-semibold text-lg">{travel}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Salad className="h-5 w-5 text-primary" />
                    <Label htmlFor="diet" className="font-semibold">Diet Choices</Label>
                  </div>
                   <div className="flex items-center gap-4">
                    <Slider
                      id="diet"
                      value={[diet]}
                      onValueChange={(value) => setDiet(value[0])}
                      max={100}
                      step={1}
                    />
                     <span className="w-12 text-right font-semibold text-lg">{diet}</span>
                  </div>
                </div>
              </CardContent>
            </div>

            <div className="relative flex flex-col items-center justify-center p-6 bg-muted/50 lg:col-span-2">
               <CardHeader className="text-center absolute top-6">
                  <CardTitle>Your Sustainability Score</CardTitle>
               </CardHeader>
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-[280px] w-full"
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={90}
                    outerRadius={120}
                    strokeWidth={2}
                    startAngle={90}
                    endAngle={450}
                    paddingAngle={2}
                  >
                    {chartData.map((entry) => (
                       <Cell key={`cell-${entry.name}`} fill={entry.fill} className="focus:outline-none focus:ring-ring" />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className={cn("text-7xl font-bold tracking-tighter", getScoreColor(sustainabilityScore))}>
                    {sustainabilityScore}
                  </span>
                  <span className="text-sm text-muted-foreground mt-1">out of 100</span>
                </div>
            </div>
          </div>
          <CardFooter className="flex-col items-start gap-4 border-t p-6">
            <div className="w-full space-y-2">
              <Label htmlFor="preferences">
                Tell us your preferences for a better tip (optional)
              </Label>
              <Input
                id="preferences"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., 'I live in an apartment', 'I like cooking'"
              />
            </div>
            <Button onClick={handleGetTip} disabled={isPending}>
              {isPending ? (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="mr-2 h-4 w-4" />
              )}
              Generate AI Sustainability Tip
            </Button>
            {aiTip && (
              <Card className="w-full bg-primary/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg text-primary">
                    <Lightbulb />
                    Your Personalized Tip
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{aiTip}</p>
                </CardContent>
              </Card>
            )}
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
