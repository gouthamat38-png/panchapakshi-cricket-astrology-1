"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CardDescription } from "@/components/ui/card"
import { UserCheck } from "lucide-react"
import { FormField, FormItem, FormMessage } from "@/components/ui/form"

interface TeamPlayersInputProps {
  form: any
  teamName: string
}

export default function TeamPlayersInput({ form, teamName }: TeamPlayersInputProps) {
  const isTeam1 = teamName === "team1Players"
  const teamColor = isTeam1 ? "blue" : "green"
  const colorClasses = {
    blue: "border-blue-200 focus:border-blue-500",
    green: "border-green-200 focus:border-green-500",
  }

  return (
    <Card className={`border-${teamColor}-200 dark:border-${teamColor}-800`}>
      <CardHeader className={`pb-3 bg-${teamColor}-50 dark:bg-${teamColor}-950/20`}>
        <CardTitle className="text-lg flex items-center gap-2">
          <UserCheck className={`h-5 w-5 text-${teamColor}-600`} />
          {isTeam1 ? "Team 1" : "Team 2"} Playing XI
        </CardTitle>
        <CardDescription>Enter all 11 players for more accurate bird-based team strength analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <FormField
          control={form.control}
          name={teamName}
          render={({ field }) => (
            <FormItem>
              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2">
                  {(field.value || Array(11).fill("")).map((player: string, index: number) => (
                    <div key={index} className="space-y-1">
                      <Label htmlFor={`${teamName}-${index}`} className="text-sm font-medium">
                        Player {index + 1} {index === 0 ? "(Captain)" : ""}
                      </Label>
                      <Input
                        id={`${teamName}-${index}`}
                        placeholder={`Enter player ${index + 1} name`}
                        value={player}
                        onChange={(e) => {
                          const newPlayers = [...(field.value || Array(11).fill(""))]
                          newPlayers[index] = e.target.value
                          field.onChange(newPlayers)
                        }}
                        className={colorClasses[teamColor]}
                      />
                    </div>
                  ))}
                </div>
                <div className="text-xs text-muted-foreground">
                  <p>
                    <strong>Note:</strong> Player names are used to determine their ruling birds based on the first
                    vowel in their names. This affects the overall team strength calculation.
                  </p>
                </div>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}
