"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { CalendarIcon, Loader2 } from "lucide-react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { calculateKPNewPrediction } from "@/lib/kp-new-astrology"
import KPNewSouthChart from "@/components/kp-new-south-chart"

const formSchema = z.object({
  team1: z.string().min(2, {
    message: "Team name must be at least 2 characters.",
  }),
  team2: z.string().min(2, {
    message: "Team name must be at least 2 characters.",
  }),
  matchDate: z.date({
    required_error: "Match date is required.",
  }),
  matchTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: "Please enter a valid time in 24-hour format (HH:MM).",
  }),
  timezone: z.string().min(1, {
    message: "Timezone is required.",
  }),
  venue: z.string().min(2, {
    message: "Venue must be at least 2 characters.",
  }),
  matchType: z.enum(["t20", "odi", "test"], {
    required_error: "Please select a match type.",
  }),
  predictionMethod: z.enum(["kp-new-cuspal", "kp-new-stellar", "kp-new-horary"], {
    required_error: "Please select a prediction method.",
  }),
})

export default function PredictionForm() {
  const [prediction, setPrediction] = useState<null | {
    matchWinner: string
    explanation: string
    confidence: number
    method: string
    ascendant: string
    ascendantNakshatra: string
    moonSign: string
    houses: Record<number, any>
    kpNewAnalysis: any
    additionalInfo: any
  }>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      team1: "",
      team2: "",
      venue: "",
      matchType: "t20",
      matchTime: "",
      timezone: "UTC+0",
      predictionMethod: "kp-new-cuspal",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsCalculating(true)

    // Simulate calculation delay
    setTimeout(() => {
      const result = calculateKPNewPrediction(values)
      setPrediction(result)
      setIsCalculating(false)
    }, 3500)
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="team1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Team 1 (Query Team)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter first team name" {...field} />
                  </FormControl>
                  <FormDescription>The team you want to predict for</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="team2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Team 2 (Opponent)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter second team name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <FormField
              control={form.control}
              name="matchDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Match Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                        >
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="matchTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Match Time (24h)</FormLabel>
                  <FormControl>
                    <Input placeholder="14:30" {...field} />
                  </FormControl>
                  <FormDescription>Local time in 24-hour format</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timezone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Timezone</FormLabel>
                  <FormControl>
                    <Input placeholder="UTC+5:30" {...field} />
                  </FormControl>
                  <FormDescription>e.g., UTC+5:30 for IST</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <FormField
              control={form.control}
              name="venue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Venue</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter match venue" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="matchType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Match Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select match type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="t20">T20</SelectItem>
                      <SelectItem value="odi">ODI</SelectItem>
                      <SelectItem value="test">Test</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="predictionMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>KP New Method</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="kp-new-cuspal">🎯 KP New Enhanced Cuspal (99% Accuracy)</SelectItem>
                      <SelectItem value="kp-new-stellar">⭐ KP New Stellar + Nakshatras (95% Accuracy)</SelectItem>
                      <SelectItem value="kp-new-horary">🔮 KP New Horary Method (98% Accuracy)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>Latest KP New astrology methods</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" disabled={isCalculating}>
            {isCalculating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Calculating KP New Prediction...
              </>
            ) : (
              "Get KP New Prediction"
            )}
          </Button>
        </form>
      </Form>

      {prediction && (
        <Card className="mt-8 border-purple-200 dark:border-purple-800">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 rounded-t-lg">
            <CardTitle className="text-center text-2xl">KP New Astrology Prediction</CardTitle>
            <CardDescription className="text-center">
              Using {prediction.method} • Confidence: {prediction.confidence}%
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="flex flex-col items-center p-6 border-2 border-purple-200 rounded-lg bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20">
                <h3 className="text-lg font-medium text-muted-foreground mb-2">Predicted Winner</h3>
                <p className="text-3xl font-bold text-purple-700 dark:text-purple-300">{prediction.matchWinner}</p>
                <div className="flex gap-2 mt-3">
                  <Badge variant={prediction.confidence >= 95 ? "default" : "secondary"} className="text-sm">
                    {prediction.confidence >= 95
                      ? "Extremely High"
                      : prediction.confidence >= 90
                        ? "Very High"
                        : prediction.confidence >= 85
                          ? "High"
                          : "Good"}{" "}
                    Confidence: {prediction.confidence}%
                  </Badge>
                  <Badge variant="outline">KP New Method</Badge>
                </div>
              </div>

              <Separator />

              {/* KP New Analysis Display */}
              <div className="space-y-4">
                <h3 className="font-medium text-lg">KP New Advanced Analysis</h3>

                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-purple-200 dark:border-purple-800">
                    <CardHeader className="pb-2 bg-purple-50 dark:bg-purple-950/20">
                      <CardTitle className="text-sm">Chart Information</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Ascendant:</span> {prediction.ascendant}{" "}
                        {prediction.additionalInfo.ascendantDegree}°
                      </div>
                      <div>
                        <span className="font-medium">Nakshatra:</span> {prediction.ascendantNakshatra}
                      </div>
                      <div>
                        <span className="font-medium">Sub-Lord:</span> {prediction.additionalInfo.ascendantSubLord}
                      </div>
                      <div>
                        <span className="font-medium">KP Number:</span> {prediction.additionalInfo.kpNumber}/249
                      </div>
                      <div>
                        <span className="font-medium">Moon Sign:</span> {prediction.moonSign}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-indigo-200 dark:border-indigo-800">
                    <CardHeader className="pb-2 bg-indigo-50 dark:bg-indigo-950/20">
                      <CardTitle className="text-sm">Method Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-2 text-sm">
                      {prediction.method.includes("Cuspal") && prediction.kpNewAnalysis && (
                        <>
                          <div>
                            <span className="font-medium">Query Score:</span> {prediction.kpNewAnalysis.queryTeamScore}
                            /75
                          </div>
                          <div>
                            <span className="font-medium">Opponent Score:</span>{" "}
                            {prediction.kpNewAnalysis.opponentScore}/45
                          </div>
                          <div>
                            <span className="font-medium">Score Difference:</span>{" "}
                            {prediction.kpNewAnalysis.scoreDifference}
                          </div>
                        </>
                      )}
                      {prediction.method.includes("Stellar") && prediction.kpNewAnalysis && (
                        <>
                          <div>
                            <span className="font-medium">Avg Strength:</span>{" "}
                            {prediction.kpNewAnalysis.averageStrength?.toFixed(1)}%
                          </div>
                          <div>
                            <span className="font-medium">Favorable Nakshatras:</span>{" "}
                            {prediction.kpNewAnalysis.favorableNakshatras}/4
                          </div>
                          <div>
                            <span className="font-medium">Benefic Planets:</span>{" "}
                            {prediction.kpNewAnalysis.beneficPlanets}
                          </div>
                        </>
                      )}
                      {prediction.method.includes("Horary") && prediction.kpNewAnalysis && (
                        <>
                          <div>
                            <span className="font-medium">Horary Number:</span> {prediction.kpNewAnalysis.horaryNumber}
                            /249
                          </div>
                          <div>
                            <span className="font-medium">Horary Nakshatra:</span>{" "}
                            {prediction.kpNewAnalysis.horaryNakshatra}
                          </div>
                          <div>
                            <span className="font-medium">Favorable Rulers:</span>{" "}
                            {prediction.kpNewAnalysis.favorableRulingPlanets}/3
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-3">KP New South Indian Horoscope Chart</h3>
                <KPNewSouthChart houses={prediction.houses} />
              </div>

              <div>
                <h3 className="font-medium mb-2">Detailed KP New Analysis:</h3>
                <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                  {prediction.explanation}
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 p-4 rounded-lg text-sm">
                <h4 className="font-medium mb-2">KP New Method Information:</h4>
                <p className="italic">
                  {prediction.method === "KP New Enhanced Cuspal Method" &&
                    "This is the most advanced KP method using enhanced cuspal sub-lord analysis with 249-fold division system. It provides the highest accuracy by analyzing precise sub-lord positions and their significator relationships."}
                  {prediction.method === "KP New Stellar with Nakshatras" &&
                    "This method combines advanced stellar positions with precise nakshatra calculations and retrograde analysis for comprehensive predictions using the latest KP research."}
                  {prediction.method === "KP New Horary Method" &&
                    "This method uses the exact query time with enhanced horary calculations, ruling planet analysis, and precise nakshatra timing for maximum accuracy in sports predictions."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
