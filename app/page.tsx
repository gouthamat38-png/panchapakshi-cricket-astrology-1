"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { CalendarIcon, Clock, Users, Trophy, Star, Moon, Sun, MapPin } from "lucide-react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { calculatePanchaPakshiPrediction } from "@/lib/pancha-pakshi"
import PanchaPakshiChart from "@/components/pancha-pakshi-chart"
import TeamPlayersInput from "@/components/team-players-input"
import BirdRelationshipChart from "@/components/bird-relationship-chart"

// Update the form schema to include toss start and end times
const formSchema = z.object({
  team1Name: z.string().min(2, "Team name must be at least 2 characters"),
  team1Captain: z.string().min(2, "Captain name must be at least 2 characters"),
  team1Players: z.array(z.string()).optional(),
  team2Name: z.string().min(2, "Team name must be at least 2 characters"),
  team2Captain: z.string().min(2, "Captain name must be at least 2 characters"),
  team2Players: z.array(z.string()).optional(),
  matchDate: z.date({
    required_error: "Match date is required",
  }),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Please enter valid time (HH:MM)"),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Please enter valid time (HH:MM)"),
  tossStartTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Please enter valid time (HH:MM)")
    .optional(),
  tossEndTime: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Please enter valid time (HH:MM)")
    .optional(),
  venue: z.string().min(2, "Venue must be at least 2 characters"),
  matchType: z.enum(["t20", "odi", "test"], {
    required_error: "Please select a match type",
  }),
})

export default function PanchaPakshiCricket() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      team1Name: "",
      team1Captain: "",
      team1Players: Array(11).fill(""),
      team2Name: "",
      team2Captain: "",
      team2Players: Array(11).fill(""),
      venue: "",
      matchType: "t20",
      startTime: "14:00",
      endTime: "18:00",
      tossStartTime: "13:30",
      tossEndTime: "13:45",
    },
  })

  const [prediction, setPrediction] = useState<any>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [activeTab, setActiveTab] = useState("basic")

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsCalculating(true)

    setTimeout(() => {
      const result = calculatePanchaPakshiPrediction(values)
      setPrediction(result)
      setIsCalculating(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 dark:from-orange-950/20 dark:via-yellow-950/20 dark:to-red-950/20">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-800 dark:text-orange-200 mb-2">
            🦚 Pancha Pakshi Cricket Astrology
          </h1>
          <p className="text-lg text-orange-600 dark:text-orange-300">
            Ancient South Indian Five Birds Astrology for Cricket Match Predictions
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <Badge variant="outline" className="text-orange-700">
              Traditional Method
            </Badge>
            <Badge variant="outline" className="text-orange-700">
              Captain Analysis
            </Badge>
            <Badge variant="outline" className="text-orange-700">
              Full Team Analysis
            </Badge>
            <Badge variant="outline" className="text-orange-700">
              Venue Influence
            </Badge>
            <Badge variant="outline" className="text-orange-700">
              Bird Relationships
            </Badge>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-orange-200 dark:border-orange-800 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-orange-100 to-yellow-100 dark:from-orange-900/30 dark:to-yellow-900/30">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-orange-600" />
                Match Details & Team Information
              </CardTitle>
              <CardDescription>Enter team details and match information for Pancha Pakshi analysis</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid grid-cols-3 mb-4">
                      <TabsTrigger value="basic">Basic Info</TabsTrigger>
                      <TabsTrigger value="team1">Team 1 Players</TabsTrigger>
                      <TabsTrigger value="team2">Team 2 Players</TabsTrigger>
                    </TabsList>

                    <TabsContent value="basic" className="space-y-6">
                      {/* Team Information */}
                      <div className="grid gap-6 md:grid-cols-2">
                        <Card className="border-blue-200 dark:border-blue-800">
                          <CardHeader className="pb-3 bg-blue-50 dark:bg-blue-950/20">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Users className="h-5 w-5 text-blue-600" />
                              Team 1 (Query Team)
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <FormField
                              control={form.control}
                              name="team1Name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Team Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="e.g., Mumbai Indians" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="team1Captain"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Captain Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="e.g., Rohit Sharma" {...field} />
                                  </FormControl>
                                  <FormDescription>Bird will be determined from captain's name</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </CardContent>
                        </Card>

                        <Card className="border-green-200 dark:border-green-800">
                          <CardHeader className="pb-3 bg-green-50 dark:bg-green-950/20">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Users className="h-5 w-5 text-green-600" />
                              Team 2 (Opponent)
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <FormField
                              control={form.control}
                              name="team2Name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Team Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="e.g., Chennai Super Kings" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="team2Captain"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Captain Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="e.g., MS Dhoni" {...field} />
                                  </FormControl>
                                  <FormDescription>Bird will be determined from captain's name</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </CardContent>
                        </Card>
                      </div>

                      {/* Match Details */}
                      <Card className="border-purple-200 dark:border-purple-800">
                        <CardHeader className="pb-3 bg-purple-50 dark:bg-purple-950/20">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Clock className="h-5 w-5 text-purple-600" />
                            Match Schedule & Venue
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {/* Update the time input section to include toss start and end times */}
                          <div className="grid gap-4 md:grid-cols-5">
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
                                          variant="outline"
                                          className={cn(
                                            "w-full pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground",
                                          )}
                                        >
                                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                      </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                      <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        initialFocus
                                      />
                                    </PopoverContent>
                                  </Popover>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="tossStartTime"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Toss Start</FormLabel>
                                  <FormControl>
                                    <Input placeholder="13:30" {...field} />
                                  </FormControl>
                                  <FormDescription>Toss ceremony start</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="tossEndTime"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Toss End</FormLabel>
                                  <FormControl>
                                    <Input placeholder="13:45" {...field} />
                                  </FormControl>
                                  <FormDescription>Toss ceremony end</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="startTime"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Match Start</FormLabel>
                                  <FormControl>
                                    <Input placeholder="14:30" {...field} />
                                  </FormControl>
                                  <FormDescription>24-hour format</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="endTime"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Match End</FormLabel>
                                  <FormControl>
                                    <Input placeholder="18:00" {...field} />
                                  </FormControl>
                                  <FormDescription>Expected end time</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div className="grid gap-4 md:grid-cols-2">
                            <FormField
                              control={form.control}
                              name="venue"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Venue</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Wankhede Stadium, Mumbai" {...field} />
                                  </FormControl>
                                  <FormDescription>Venue name affects bird determination</FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="matchType"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Match Format</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select format" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      <SelectItem value="t20">T20 Match</SelectItem>
                                      <SelectItem value="odi">ODI Match</SelectItem>
                                      <SelectItem value="test">Test Match</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="team1">
                      <TeamPlayersInput form={form} teamName="team1Players" />
                    </TabsContent>

                    <TabsContent value="team2">
                      <TeamPlayersInput form={form} teamName="team2Players" />
                    </TabsContent>
                  </Tabs>

                  <Button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg"
                    disabled={isCalculating}
                  >
                    {isCalculating ? (
                      <>
                        <Star className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing Pancha Pakshi...
                      </>
                    ) : (
                      <>
                        <Star className="mr-2 h-5 w-5" />
                        Get Pancha Pakshi Prediction
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {prediction && (
            <div className="mt-8 space-y-6">
              {/* Main Prediction Result */}
              <Card className="border-green-200 dark:border-green-800 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30">
                  <CardTitle className="text-center text-2xl flex items-center justify-center gap-2">
                    <Trophy className="h-8 w-8 text-green-600" />
                    Pancha Pakshi Prediction Result
                  </CardTitle>
                  <CardDescription className="text-center text-lg">
                    Based on {prediction.moonPhase} Moon • {prediction.dayOfWeek} • Traditional Five Birds Analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border-2 border-green-200 dark:border-green-800">
                      <Trophy className="h-8 w-8 text-green-600" />
                      <div>
                        <p className="text-sm text-muted-foreground">Predicted Winner</p>
                        <p className="text-3xl font-bold text-green-700 dark:text-green-300">{prediction.winner}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Confidence: <span className="font-medium">{prediction.winConfidence}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <Card className="border-blue-200 dark:border-blue-800">
                      <CardHeader className="pb-3 bg-blue-50 dark:bg-blue-950/20">
                        <CardTitle className="text-lg">{prediction.team1.name} Analysis</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Captain:</span>
                          <span>{prediction.team1.captain}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Captain Bird:</span>
                          <Badge variant="outline" className="text-blue-700">
                            {prediction.team1.bird} {prediction.team1.birdEmoji}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Team Bird:</span>
                          <Badge variant="outline" className="text-blue-600">
                            {prediction.team1.teamBird} {prediction.team1.teamBirdEmoji}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Current State:</span>
                          <Badge
                            variant={
                              prediction.team1.currentState === "Rule" || prediction.team1.currentState === "Walk"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {prediction.team1.currentState}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Team Strength:</span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < prediction.team1.strength ? "text-yellow-500 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Players Strength:</span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < prediction.team1.playersStrength
                                    ? "text-yellow-500 fill-current"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-green-200 dark:border-green-800">
                      <CardHeader className="pb-3 bg-green-50 dark:bg-green-950/20">
                        <CardTitle className="text-lg">{prediction.team2.name} Analysis</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Captain:</span>
                          <span>{prediction.team2.captain}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Captain Bird:</span>
                          <Badge variant="outline" className="text-green-700">
                            {prediction.team2.bird} {prediction.team2.birdEmoji}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Team Bird:</span>
                          <Badge variant="outline" className="text-green-600">
                            {prediction.team2.teamBird} {prediction.team2.teamBirdEmoji}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Current State:</span>
                          <Badge
                            variant={
                              prediction.team2.currentState === "Rule" || prediction.team2.currentState === "Walk"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {prediction.team2.currentState}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Team Strength:</span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < prediction.team2.strength ? "text-yellow-500 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Players Strength:</span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < prediction.team2.playersStrength
                                    ? "text-yellow-500 fill-current"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Toss Prediction */}
                  {prediction.tossPrediction && (
                    <Card className="border-yellow-200 dark:border-yellow-800">
                      <CardHeader className="bg-yellow-50 dark:bg-yellow-950/20">
                        <CardTitle className="flex items-center gap-2">
                          <Clock className="h-6 w-6 text-yellow-600" />
                          Enhanced Toss Prediction
                        </CardTitle>
                        <CardDescription>
                          Based on team names, captain names, and bird states during toss period
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="text-center mb-4">
                          <div className="inline-flex items-center gap-2 p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border-2 border-yellow-200 dark:border-yellow-800">
                            <Trophy className="h-6 w-6 text-yellow-600" />
                            <div>
                              <p className="text-sm text-muted-foreground">Toss Winner Prediction</p>
                              <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
                                {prediction.tossPrediction.tossWinner}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                from {prediction.tossPrediction.detailedAnalysis?.winningTeam}
                              </p>
                              <p className="text-sm text-muted-foreground mt-1">
                                Confidence:{" "}
                                <span className="font-medium">{prediction.tossPrediction.tossConfidence}</span>
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 mb-4">
                          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                            <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                              {prediction.team1.name}
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Captain ({prediction.team1.bird}):</span>
                                <span>{prediction.team1.captain}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Team Bird ({prediction.team1.teamBird}):</span>
                                <span>{prediction.team1.name}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span>Combined Strength:</span>
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < prediction.tossPrediction.team1TossStrength
                                        ? "text-yellow-500 fill-current"
                                        : "text-gray-300"
                                    }`}
                                  />
                                ))}
                                <span className="ml-2">({prediction.tossPrediction.team1TossStrength}/5)</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                            <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">
                              {prediction.team2.name}
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Captain ({prediction.team2.bird}):</span>
                                <span>{prediction.team2.captain}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Team Bird ({prediction.team2.teamBird}):</span>
                                <span>{prediction.team2.name}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span>Combined Strength:</span>
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < prediction.tossPrediction.team2TossStrength
                                        ? "text-yellow-500 fill-current"
                                        : "text-gray-300"
                                    }`}
                                  />
                                ))}
                                <span className="ml-2">({prediction.tossPrediction.team2TossStrength}/5)</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Detailed Toss Analysis */}
                        {prediction.tossPrediction.detailedAnalysis && (
                          <div className="space-y-3">
                            <h4 className="font-medium">Detailed Toss Analysis:</h4>

                            <div className="grid gap-2 md:grid-cols-2 text-xs">
                              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded">
                                <span className="font-medium">Toss Periods:</span>{" "}
                                {prediction.tossPrediction.detailedAnalysis.tossPeriods.join(", ")}
                              </div>
                              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded">
                                <span className="font-medium">Score Difference:</span>{" "}
                                {Math.abs(
                                  prediction.tossPrediction.detailedAnalysis.team1FinalScore -
                                    prediction.tossPrediction.detailedAnalysis.team2FinalScore,
                                ).toFixed(2)}
                              </div>
                              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded">
                                <span className="font-medium">{prediction.team1.name} Bonuses:</span> Moon: +
                                {prediction.tossPrediction.detailedAnalysis.team1MoonBonus.toFixed(1)}, Day: +
                                {prediction.tossPrediction.detailedAnalysis.team1DayBonus.toFixed(1)}
                              </div>
                              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded">
                                <span className="font-medium">{prediction.team2.name} Bonuses:</span> Moon: +
                                {prediction.tossPrediction.detailedAnalysis.team2MoonBonus.toFixed(1)}, Day: +
                                {prediction.tossPrediction.detailedAnalysis.team2DayBonus.toFixed(1)}
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-900 rounded text-sm text-muted-foreground">
                          {prediction.tossPrediction.explanation}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Separator />

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Moon className="h-5 w-5" />
                        Match Day Analysis
                      </h3>
                      <div className="grid gap-4 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Day of Week:</span>
                          <Badge variant="outline">{prediction.dayOfWeek}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Moon Phase:</span>
                          <Badge variant="outline" className="flex items-center gap-1">
                            {prediction.moonPhase === "Waxing" ? (
                              <Sun className="h-3 w-3" />
                            ) : (
                              <Moon className="h-3 w-3" />
                            )}
                            {prediction.moonPhase}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Overall Favor:</span>
                          <Badge variant={prediction.overallFavor === "High" ? "default" : "secondary"}>
                            {prediction.overallFavor}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        Venue Analysis
                      </h3>
                      <div className="grid gap-4 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Venue:</span>
                          <span>{prediction.venue}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Venue Bird:</span>
                          <Badge variant="outline" className="flex items-center gap-1">
                            {prediction.venueBird} {prediction.venueBirdEmoji}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Venue Favors:</span>
                          <Badge>{prediction.venueFavors}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bird Relationship Analysis */}
              <BirdRelationshipChart
                birdRelationships={prediction.birdRelationships}
                team1Bird={prediction.team1.bird}
                team2Bird={prediction.team2.bird}
                venueBird={prediction.venueBird}
                team1Name={prediction.team1.name}
                team2Name={prediction.team2.name}
              />

              {/* Time Analysis Chart */}
              <PanchaPakshiChart
                timeSlots={prediction.timeAnalysis}
                team1Bird={prediction.team1.bird}
                team2Bird={prediction.team2.bird}
                moonPhase={prediction.moonPhase}
                dayOfWeek={prediction.dayOfWeek}
              />

              {/* Players Analysis */}
              <Card className="border-purple-200 dark:border-purple-800">
                <CardHeader className="bg-purple-50 dark:bg-purple-950/20">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-6 w-6 text-purple-600" />
                    Players Bird Analysis
                  </CardTitle>
                  <CardDescription>
                    Bird distribution and strength analysis for all 11 players of each team
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="font-medium text-lg mb-3 text-blue-700">{prediction.team1.name} Players</h3>
                      <div className="space-y-2">
                        {prediction.team1.playerAnalysis.map((player: any, index: number) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-950/20 rounded"
                          >
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="w-6 h-6 flex items-center justify-center p-0">
                                {index + 1}
                              </Badge>
                              <span>{player.name || `Player ${index + 1}`}</span>
                            </div>
                            <Badge variant="outline" className="text-blue-700">
                              {player.bird} {player.birdEmoji}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Bird Distribution:</span>
                          <div className="flex gap-1">
                            {Object.entries(prediction.team1.birdDistribution).map(([bird, count]: [string, any]) => (
                              <Badge key={bird} variant="outline" className="text-blue-700">
                                {bird}: {count}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium text-lg mb-3 text-green-700">{prediction.team2.name} Players</h3>
                      <div className="space-y-2">
                        {prediction.team2.playerAnalysis.map((player: any, index: number) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-950/20 rounded"
                          >
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="w-6 h-6 flex items-center justify-center p-0">
                                {index + 1}
                              </Badge>
                              <span>{player.name || `Player ${index + 1}`}</span>
                            </div>
                            <Badge variant="outline" className="text-green-700">
                              {player.bird} {player.birdEmoji}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Bird Distribution:</span>
                          <div className="flex gap-1">
                            {Object.entries(prediction.team2.birdDistribution).map(([bird, count]: [string, any]) => (
                              <Badge key={bird} variant="outline" className="text-green-700">
                                {bird}: {count}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Analysis */}
              <Card className="border-orange-200 dark:border-orange-800">
                <CardHeader className="bg-orange-50 dark:bg-orange-950/20">
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-6 w-6 text-orange-600" />
                    Detailed Pancha Pakshi Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="bird-method">
                      <AccordionTrigger>Bird Determination Method</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {prediction.explanation.birdMethod}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="venue-analysis">
                      <AccordionTrigger>Venue Analysis</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {prediction.explanation.venueAnalysis}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="time-analysis">
                      <AccordionTrigger>Time Slot Analysis</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {prediction.explanation.timeAnalysis}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="player-analysis">
                      <AccordionTrigger>Player Analysis</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {prediction.explanation.playerAnalysis}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="bird-relationships">
                      <AccordionTrigger>Bird Relationships</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {prediction.explanation.birdRelationships}
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="final-prediction">
                      <AccordionTrigger>Final Prediction Logic</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {prediction.explanation.finalPrediction}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>

              {/* Traditional Information */}
              <Card className="border-yellow-200 dark:border-yellow-800">
                <CardHeader className="bg-yellow-50 dark:bg-yellow-950/20">
                  <CardTitle className="text-lg">About Pancha Pakshi Astrology</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p>
                      <strong>Pancha Pakshi</strong> (Five Birds) is an ancient South Indian astrological system that
                      uses five birds - Vulture, Owl, Crow, Cock, and Peacock - to predict auspicious and inauspicious
                      times.
                    </p>
                    <p>
                      Each bird has five states: <strong>Rule</strong> (most powerful), <strong>Eat</strong>,{" "}
                      <strong>Walk</strong>,<strong>Sleep</strong>, and <strong>Die</strong> (weakest). The best times
                      for important activities are when your bird is in Rule or Walk state.
                    </p>
                    <p>
                      This system considers the moon phase (waxing/waning), day of the week, and specific time periods
                      to determine the most favorable conditions for success. Additionally, birds have friendly and
                      enemy relationships with each other, which can influence outcomes.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
