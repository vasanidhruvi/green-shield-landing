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
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { getAiTipAction } from "@/app/actions";
import { Lightbulb, LoaderCircle } from "lucide-react";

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
        <Card className="mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-2 lg:border-r">
              <CardHeader>
                <CardTitle>Your Sustainability Score</CardTitle>
                <CardDescription>
                  Adjust the sliders to reflect your lifestyle habits.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 p-6">
                <div className="space-y-4">
                  <Label htmlFor="energy">Energy Consumption</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      id="energy"
                      value={[energy]}
                      onValueChange={(value) => setEnergy(value[0])}
                      max={100}
                      step={1}
                    />
                    <span className="font-semibold">{energy}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label htmlFor="travel">Travel Footprint</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      id="travel"
                      value={[travel]}
                      onValueChange={(value) => setTravel(value[0])}
                      max={100}
                      step={1}
                    />
                     <span className="font-semibold">{travel}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label htmlFor="diet">Diet Choices</Label>
                   <div className="flex items-center gap-4">
                    <Slider
                      id="diet"
                      value={[diet]}
                      onValueChange={(value) => setDiet(value[0])}
                      max={100}
                      step={1}
                    />
                     <span className="font-semibold">{diet}</span>
                  </div>
                </div>
              </CardContent>
            </div>

            <div className="relative flex flex-col items-center justify-center p-6">
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-[250px]"
              >
                <PieChart>
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    strokeWidth={5}
                  >
                    {chartData.map((entry) => (
                       <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-foreground">
                    {sustainabilityScore}
                  </span>
                  <span className="text-sm text-muted-foreground">Score</span>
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
              <Card className="w-full bg-primary/10">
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
