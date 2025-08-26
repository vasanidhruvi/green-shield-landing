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
import { Lightbulb, LoaderCircle } from "lucide-react";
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
  const [aiTip, setAiTip] = useState<{title: string, description: string} | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const score = Math.round(100 - (energy + travel + diet) / 3);
    setSustainabilityScore(score);
  }, [energy, travel, diet]);

  const chartData = useMemo(() => {
    return [
      { name: "energy", value: energy, fill: "var(--color-energy)" },
      { name: "travel", value: travel, fill: "var(--color-travel)" },
      { name: "diet", value: diet, fill: "var(--color-diet)" },
    ];
  }, [energy, travel, diet]);

  const handleGetTip = () => {
    startTransition(async () => {
      const result = await getAiTipAction({
        userScore: sustainabilityScore,
        userPreferences: preferences || "general sustainability",
      });
      setAiTip(result);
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
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-6">
              <CardHeader>
                <CardTitle>Your Sustainability Controls</CardTitle>
                <CardDescription>
                  Adjust the sliders to reflect your lifestyle habits.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="energy">Energy Consumption</Label>
                    <span className="font-medium text-foreground">{energy}</span>
                  </div>
                  <Slider
                    id="energy"
                    value={[energy]}
                    onValueChange={(value) => setEnergy(value[0])}
                    max={100}
                    step={1}
                  />
                </div>
                <div className="grid gap-2">
                   <div className="flex items-center justify-between">
                    <Label htmlFor="travel">Travel Footprint</Label>
                    <span className="font-medium text-foreground">{travel}</span>
                  </div>
                  <Slider
                    id="travel"
                    value={[travel]}
                    onValueChange={(value) => setTravel(value[0])}
                    max={100}
                    step={1}
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="diet">Diet Choices</Label>
                    <span className="font-medium text-foreground">{diet}</span>
                  </div>
                  <Slider
                    id="diet"
                    value={[diet]}
                    onValueChange={(value) => setDiet(value[0])}
                    max={100}
                    step={1}
                  />
                </div>
              </CardContent>
            </div>

            <div className="relative flex flex-col items-center justify-center bg-muted/50 p-6">
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-[250px] w-full"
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
                    innerRadius={80}
                    outerRadius={110}
                    strokeWidth={2}
                  >
                    {chartData.map((entry) => (
                       <Cell key={`cell-${entry.name}`} fill={entry.fill} />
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
            <div className="grid w-full gap-4 md:grid-cols-2">
                <div className="space-y-2">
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
                <div className="flex items-end">
                    <Button onClick={handleGetTip} disabled={isPending} className="w-full md:w-auto">
                        {isPending ? (
                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Lightbulb className="mr-2 h-4 w-4" />
                        )}
                        Get AI Tip
                    </Button>
                </div>
            </div>
             {isPending && !aiTip && (
              <div className="flex items-center text-sm text-muted-foreground mt-4 w-full">
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Generating your personalized tip...
              </div>
            )}
            {aiTip && (
                <Card className="mt-4 w-full bg-primary/5 border-primary/20">
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-4">
                        <div className="flex-shrink-0">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                <Lightbulb className="h-6 w-6 text-primary" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <CardTitle className="text-lg font-semibold text-foreground">{aiTip.title}</CardTitle>
                            <CardDescription className="text-base text-foreground/80 pt-1">{aiTip.description}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            )}
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
