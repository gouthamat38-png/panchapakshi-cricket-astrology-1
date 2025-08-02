"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Swords, Minus, MapPin } from "lucide-react"

type Bird = "Vulture" | "Owl" | "Crow" | "Cock" | "Peacock"
type Relationship = "Friend" | "Enemy" | "Neutral" | "Self"

interface BirdRelationshipChartProps {
  team1Bird: Bird
  team2Bird: Bird
  venueBird: Bird
  team1Name: string
  team2Name: string
  birdRelationships: {
    team1ToTeam2: Relationship
    team2ToTeam1: Relationship
    team1ToVenue: Relationship
    team2ToVenue: Relationship
  }
}

const BIRD_EMOJIS: Record<Bird, string> = {
  Vulture: "🦅",
  Owl: "🦉",
  Crow: "🐦‍⬛",
  Cock: "🐓",
  Peacock: "🦚",
}

const RELATIONSHIP_ICONS = {
  Friend: <Heart className="h-4 w-4 text-green-600" />,
  Enemy: <Swords className="h-4 w-4 text-red-600" />,
  Neutral: <Minus className="h-4 w-4 text-gray-600" />,
  Self: <Heart className="h-4 w-4 text-blue-600" />,
}

const RELATIONSHIP_COLORS = {
  Friend: "bg-green-100 text-green-800 border-green-200",
  Enemy: "bg-red-100 text-red-800 border-red-200",
  Neutral: "bg-gray-100 text-gray-800 border-gray-200",
  Self: "bg-blue-100 text-blue-800 border-blue-200",
}

export default function BirdRelationshipChart({
  team1Bird,
  team2Bird,
  venueBird,
  team1Name,
  team2Name,
  birdRelationships,
}: BirdRelationshipChartProps) {
  return (
    <Card className="border-indigo-200 dark:border-indigo-800">
      <CardHeader className="bg-indigo-50 dark:bg-indigo-950/20">
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-6 w-6 text-indigo-600" />
          Bird Relationship Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          {/* Team Birds */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader className="pb-2 bg-blue-50 dark:bg-blue-950/20">
                <CardTitle className="text-sm text-center">{team1Name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 text-center">
                <div className="text-4xl mb-2">{BIRD_EMOJIS[team1Bird]}</div>
                <Badge variant="outline" className="text-blue-700">
                  {team1Bird}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-purple-200 dark:border-purple-800">
              <CardHeader className="pb-2 bg-purple-50 dark:bg-purple-950/20">
                <CardTitle className="text-sm text-center flex items-center justify-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Venue
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 text-center">
                <div className="text-4xl mb-2">{BIRD_EMOJIS[venueBird]}</div>
                <Badge variant="outline" className="text-purple-700">
                  {venueBird}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-green-200 dark:border-green-800">
              <CardHeader className="pb-2 bg-green-50 dark:bg-green-950/20">
                <CardTitle className="text-sm text-center">{team2Name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 text-center">
                <div className="text-4xl mb-2">{BIRD_EMOJIS[team2Bird]}</div>
                <Badge variant="outline" className="text-green-700">
                  {team2Bird}
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Relationships */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Bird Relationships</h3>

            <div className="grid gap-3 md:grid-cols-2">
              {/* Team vs Team */}
              <Card className={`border ${RELATIONSHIP_COLORS[birdRelationships.team1ToTeam2]}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{BIRD_EMOJIS[team1Bird]}</span>
                      <span className="text-sm font-medium">{team1Bird}</span>
                      <span className="text-xs">to</span>
                      <span>{BIRD_EMOJIS[team2Bird]}</span>
                      <span className="text-sm font-medium">{team2Bird}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {RELATIONSHIP_ICONS[birdRelationships.team1ToTeam2]}
                      <Badge variant="outline" className={RELATIONSHIP_COLORS[birdRelationships.team1ToTeam2]}>
                        {birdRelationships.team1ToTeam2}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`border ${RELATIONSHIP_COLORS[birdRelationships.team2ToTeam1]}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{BIRD_EMOJIS[team2Bird]}</span>
                      <span className="text-sm font-medium">{team2Bird}</span>
                      <span className="text-xs">to</span>
                      <span>{BIRD_EMOJIS[team1Bird]}</span>
                      <span className="text-sm font-medium">{team1Bird}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {RELATIONSHIP_ICONS[birdRelationships.team2ToTeam1]}
                      <Badge variant="outline" className={RELATIONSHIP_COLORS[birdRelationships.team2ToTeam1]}>
                        {birdRelationships.team2ToTeam1}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Team vs Venue */}
              <Card className={`border ${RELATIONSHIP_COLORS[birdRelationships.team1ToVenue]}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{BIRD_EMOJIS[team1Bird]}</span>
                      <span className="text-sm font-medium">{team1Bird}</span>
                      <span className="text-xs">to</span>
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-medium">{venueBird}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {RELATIONSHIP_ICONS[birdRelationships.team1ToVenue]}
                      <Badge variant="outline" className={RELATIONSHIP_COLORS[birdRelationships.team1ToVenue]}>
                        {birdRelationships.team1ToVenue}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`border ${RELATIONSHIP_COLORS[birdRelationships.team2ToVenue]}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{BIRD_EMOJIS[team2Bird]}</span>
                      <span className="text-sm font-medium">{team2Bird}</span>
                      <span className="text-xs">to</span>
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-medium">{venueBird}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {RELATIONSHIP_ICONS[birdRelationships.team2ToVenue]}
                      <Badge variant="outline" className={RELATIONSHIP_COLORS[birdRelationships.team2ToVenue]}>
                        {birdRelationships.team2ToVenue}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Relationship Impact */}
          <Card className="bg-gray-50 dark:bg-gray-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Relationship Impact on Match</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm text-muted-foreground space-y-1">
                <p>
                  <strong>Friendly Birds:</strong> When a team's bird is friendly to another, it provides a positive
                  influence and increases chances of success.
                </p>
                <p>
                  <strong>Enemy Birds:</strong> When birds are enemies, it creates negative influence and reduces
                  chances of success.
                </p>
                <p>
                  <strong>Venue Influence:</strong> The venue's bird affects both teams. A friendly relationship with
                  the venue bird provides home advantage.
                </p>
                <p>
                  <strong>Traditional Relationships:</strong> Vulture ↔ Peacock/Owl (Friends), Crow ↔ Owl/Cock
                  (Friends), Peacock ↔ Vulture/Cock (Friends)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  )
}
