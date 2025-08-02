"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample prediction history data
const samplePredictions = [
  {
    id: 1,
    date: "2025-05-20",
    team1: "India",
    team2: "Australia",
    predictedWinner: "India",
    actualWinner: "India",
    tossWinner: "Australia",
    confidence: 75,
    accurate: true,
  },
  {
    id: 2,
    date: "2025-05-15",
    team1: "England",
    team2: "South Africa",
    predictedWinner: "England",
    actualWinner: "South Africa",
    tossWinner: "England",
    confidence: 60,
    accurate: false,
  },
  {
    id: 3,
    date: "2025-05-10",
    team1: "New Zealand",
    team2: "Pakistan",
    predictedWinner: "Pakistan",
    actualWinner: "Pakistan",
    tossWinner: "New Zealand",
    confidence: 80,
    accurate: true,
  },
  {
    id: 4,
    date: "2025-05-05",
    team1: "West Indies",
    team2: "Sri Lanka",
    predictedWinner: "West Indies",
    actualWinner: "West Indies",
    tossWinner: "Sri Lanka",
    confidence: 65,
    accurate: true,
  },
  {
    id: 5,
    date: "2025-04-30",
    team1: "Bangladesh",
    team2: "Afghanistan",
    predictedWinner: "Bangladesh",
    actualWinner: "Afghanistan",
    tossWinner: "Bangladesh",
    confidence: 55,
    accurate: false,
  },
]

export default function HistoryPage() {
  const [predictions, setPredictions] = useState(samplePredictions)
  const [searchTerm, setSearchTerm] = useState("")

  // Filter predictions based on search term
  const filteredPredictions = predictions.filter(
    (prediction) =>
      prediction.team1.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prediction.team2.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Calculate accuracy statistics
  const totalPredictions = predictions.length
  const accuratePredictions = predictions.filter((p) => p.accurate).length
  const accuracyPercentage = Math.round((accuratePredictions / totalPredictions) * 100)

  // Group predictions by month
  const predictionsByMonth: Record<string, typeof predictions> = {}

  predictions.forEach((prediction) => {
    const date = new Date(prediction.date)
    const monthYear = `${date.toLocaleString("default", { month: "long" })} ${date.getFullYear()}`

    if (!predictionsByMonth[monthYear]) {
      predictionsByMonth[monthYear] = []
    }

    predictionsByMonth[monthYear].push(prediction)
  })

  return (
    <div className="container py-12">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold mb-6">Prediction History</h1>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPredictions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Accurate Predictions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accuratePredictions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accuracyPercentage}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <Label htmlFor="search" className="mb-2 block">
          Search Teams
        </Label>
        <Input
          id="search"
          placeholder="Search by team name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Predictions</TabsTrigger>
          <TabsTrigger value="accurate">Accurate</TabsTrigger>
          <TabsTrigger value="inaccurate">Inaccurate</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {filteredPredictions.length > 0 ? (
            filteredPredictions.map((prediction) => <PredictionCard key={prediction.id} prediction={prediction} />)
          ) : (
            <div className="text-center py-8 text-muted-foreground">No predictions found matching your search.</div>
          )}
        </TabsContent>

        <TabsContent value="accurate" className="space-y-6">
          {filteredPredictions.filter((p) => p.accurate).length > 0 ? (
            filteredPredictions
              .filter((p) => p.accurate)
              .map((prediction) => <PredictionCard key={prediction.id} prediction={prediction} />)
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No accurate predictions found matching your search.
            </div>
          )}
        </TabsContent>

        <TabsContent value="inaccurate" className="space-y-6">
          {filteredPredictions.filter((p) => !p.accurate).length > 0 ? (
            filteredPredictions
              .filter((p) => !p.accurate)
              .map((prediction) => <PredictionCard key={prediction.id} prediction={prediction} />)
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No inaccurate predictions found matching your search.
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function PredictionCard({ prediction }: { prediction: (typeof samplePredictions)[0] }) {
  return (
    <Card
      className={prediction.accurate ? "border-green-200 dark:border-green-900" : "border-red-200 dark:border-red-900"}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">
              {prediction.team1} vs {prediction.team2}
            </CardTitle>
            <CardDescription>{new Date(prediction.date).toLocaleDateString()}</CardDescription>
          </div>
          <Badge variant={prediction.accurate ? "outline" : "destructive"}>
            {prediction.accurate ? "Accurate" : "Inaccurate"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2 md:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">Predicted Winner</p>
            <p className="font-medium">{prediction.predictedWinner}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Actual Winner</p>
            <p className="font-medium">{prediction.actualWinner}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Confidence</p>
            <p className="font-medium">{prediction.confidence}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
