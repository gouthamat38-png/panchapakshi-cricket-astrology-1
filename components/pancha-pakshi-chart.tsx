"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, TrendingUp, TrendingDown } from "lucide-react"

type TimeSlot = {
  period: number
  timeSlot: string
  team1State: string
  team2State: string
  team1Strength: number
  team2Strength: number
  isMatchTime: boolean
}

type Props = {
  timeSlots: TimeSlot[]
  team1Bird: string
  team2Bird: string
  moonPhase: string
  dayOfWeek: string
}

const STATE_COLORS = {
  Rule: "bg-green-500 text-white",
  Walk: "bg-blue-500 text-white",
  Eat: "bg-yellow-500 text-white",
  Sleep: "bg-orange-500 text-white",
  Die: "bg-red-500 text-white",
}

const STATE_DESCRIPTIONS = {
  Rule: "Most Powerful - Excellent time for important activities",
  Walk: "Strong - Good time for action and decisions",
  Eat: "Moderate - Average time for activities",
  Sleep: "Weak - Not ideal for important tasks",
  Die: "Weakest - Avoid important activities",
}

export default function PanchaPakshiChart({ timeSlots, team1Bird, team2Bird, moonPhase, dayOfWeek }: Props) {
  return (
    <Card className="border-purple-200 dark:border-purple-800">
      <CardHeader className="bg-purple-50 dark:bg-purple-950/20">
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-6 w-6 text-purple-600" />
          Time Period Analysis - {dayOfWeek} ({moonPhase} Moon)
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Legend */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
            {Object.entries(STATE_COLORS).map(([state, colorClass]) => (
              <div key={state} className="text-center">
                <Badge className={`${colorClass} mb-1`}>{state}</Badge>
                <p className="text-xs text-muted-foreground">
                  {state === "Rule"
                    ? "Best"
                    : state === "Walk"
                      ? "Good"
                      : state === "Eat"
                        ? "OK"
                        : state === "Sleep"
                          ? "Poor"
                          : "Worst"}
                </p>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="space-y-3">
            {timeSlots.map((slot) => (
              <Card
                key={slot.period}
                className={`${slot.isMatchTime ? "border-2 border-green-400 bg-green-50 dark:bg-green-950/20" : "border-gray-200"}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono">
                        Period {slot.period}
                      </Badge>
                      <span className="font-medium">{slot.timeSlot}</span>
                      {slot.isMatchTime && <Badge className="bg-green-600 text-white">Match Time</Badge>}
                    </div>
                    <div className="flex items-center gap-2">
                      {slot.team1Strength > slot.team2Strength ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : slot.team1Strength < slot.team2Strength ? (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      ) : (
                        <span className="h-4 w-4" />
                      )}
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {/* Team 1 */}
                    <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <div>
                        <p className="font-medium text-blue-800 dark:text-blue-200">{team1Bird} Team</p>
                        <p className="text-sm text-blue-600 dark:text-blue-300">
                          State:{" "}
                          <Badge className={STATE_COLORS[slot.team1State as keyof typeof STATE_COLORS]}>
                            {slot.team1State}
                          </Badge>
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < slot.team1Strength ? "text-yellow-500 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Team 2 */}
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                      <div>
                        <p className="font-medium text-green-800 dark:text-green-200">{team2Bird} Team</p>
                        <p className="text-sm text-green-600 dark:text-green-300">
                          State:{" "}
                          <Badge className={STATE_COLORS[slot.team2State as keyof typeof STATE_COLORS]}>
                            {slot.team2State}
                          </Badge>
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < slot.team2Strength ? "text-yellow-500 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Period Summary */}
                  <div className="mt-3 p-2 bg-gray-50 dark:bg-gray-900 rounded text-sm">
                    <p className="text-muted-foreground">
                      <strong>Period Summary:</strong>{" "}
                      {slot.team1Strength > slot.team2Strength
                        ? `${team1Bird} team has advantage (${slot.team1Strength} vs ${slot.team2Strength})`
                        : slot.team1Strength < slot.team2Strength
                          ? `${team2Bird} team has advantage (${slot.team2Strength} vs ${slot.team1Strength})`
                          : `Both teams are equally matched (${slot.team1Strength} vs ${slot.team2Strength})`}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* State Descriptions */}
          <Card className="bg-gray-50 dark:bg-gray-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Bird State Meanings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {Object.entries(STATE_DESCRIPTIONS).map(([state, description]) => (
                <div key={state} className="flex items-start gap-3">
                  <Badge className={`${STATE_COLORS[state as keyof typeof STATE_COLORS]} min-w-16`}>{state}</Badge>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}
