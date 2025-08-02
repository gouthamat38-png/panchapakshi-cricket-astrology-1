import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = {
  title: "Learn KP Astrology for Cricket",
  description: "Learn how to use KP astrology principles to predict cricket match outcomes",
}

export default function LearnPage() {
  return (
    <div className="container max-w-4xl py-12">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold mb-6">Learn KP Astrology for Cricket Predictions</h1>

      <Tabs defaultValue="basics" className="w-full">
        <TabsList className="mb-4 w-full justify-start">
          <TabsTrigger value="basics">KP Basics</TabsTrigger>
          <TabsTrigger value="houses">Houses & Significators</TabsTrigger>
          <TabsTrigger value="cricket">Cricket Applications</TabsTrigger>
          <TabsTrigger value="examples">Example Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="space-y-6">
          <div className="prose dark:prose-invert max-w-none">
            <h2>Introduction to KP Astrology</h2>
            <p>
              Krishnamurti Paddhati (KP) is a refined system of astrology developed by Professor K.S. Krishnamurti in
              the 20th century. It builds upon traditional Vedic astrology but introduces several innovative concepts
              that make predictions more precise.
            </p>

            <h3>Key Concepts in KP Astrology</h3>

            <h4>1. Sub-Lords</h4>
            <p>
              In KP astrology, each sign is divided into 9 parts called Nakshatras, and each Nakshatra is further
              divided into 9 sub-divisions. These sub-divisions are ruled by different planets, known as sub-lords. The
              sub-lord of a house cusp is crucial for prediction.
            </p>

            <h4>2. Significators</h4>
            <p>
              Significators are planets that have the power to influence the matters of a particular house. In KP, a
              planet becomes a significator of a house if:
            </p>
            <ul>
              <li>It owns the house</li>
              <li>It is posited in the house</li>
              <li>It aspects the house</li>
              <li>It is posited in the constellation of a planet connected to the house</li>
            </ul>

            <h4>3. Ruling Planets</h4>
            <p>The ruling planets at the time of a query or event are determined by analyzing:</p>
            <ul>
              <li>The lord of the ascendant sign</li>
              <li>The lord of the constellation in which the ascendant falls</li>
              <li>The lord of the sub-division in which the ascendant falls</li>
            </ul>

            <h4>4. Stellar Astrology</h4>
            <p>
              KP places great emphasis on the 27 Nakshatras (constellations) and their sub-divisions, rather than just
              the 12 zodiac signs. This allows for more precise predictions.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="houses" className="space-y-6">
          <div className="prose dark:prose-invert max-w-none">
            <h2>Houses and Their Significators in KP Astrology</h2>

            <p>
              In KP astrology, each of the 12 houses represents different aspects of life. Understanding the
              significance of each house is crucial for making accurate predictions.
            </p>

            <h3>The 12 Houses and Their Meanings</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>1st House (Ascendant)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Self, personality, physical appearance, general well-being, and new beginnings.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>2nd House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Wealth, family, speech, and resources.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>3rd House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Courage, siblings, communication, and short journeys.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>4th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Home, mother, emotional well-being, and domestic happiness.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>5th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Creativity, children, romance, and speculation.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>6th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Service, health, enemies, debts, and obstacles.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>7th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Partnership, marriage, business relationships, and contracts.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>8th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Transformation, joint resources, occult, and longevity.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>9th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Higher learning, philosophy, long journeys, and fortune.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>10th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Career, status, reputation, and authority figures.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>11th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Gains, friends, hopes, and aspirations.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>12th House</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Losses, isolation, spirituality, and hidden matters.</p>
                </CardContent>
              </Card>
            </div>

            <h3>Significators in KP Astrology</h3>

            <p>In KP astrology, significators are determined through a four-fold analysis:</p>

            <ol>
              <li>
                <strong>Occupant:</strong> A planet placed in a house becomes its occupant significator.
              </li>
              <li>
                <strong>Owner:</strong> The planet that rules the sign on a house cusp becomes its owner significator.
              </li>
              <li>
                <strong>Constellation Lord:</strong> The lord of the constellation in which a house cusp falls.
              </li>
              <li>
                <strong>Sub-Lord:</strong> The lord of the sub-division in which a house cusp falls.
              </li>
            </ol>

            <p>
              The sub-lord of a house cusp is the most important factor in determining whether the matters of that house
              will materialize or not.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="cricket" className="space-y-6">
          <div className="prose dark:prose-invert max-w-none">
            <h2>Applying KP Astrology to Cricket Predictions</h2>

            <p>
              KP astrology can be effectively applied to predict cricket match outcomes by analyzing specific houses and
              their significators.
            </p>

            <h3>Key Houses for Cricket Predictions</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mb-6">
              <Card className="border-purple-200 dark:border-purple-800">
                <CardHeader className="pb-2 bg-purple-50 dark:bg-purple-950/20">
                  <CardTitle>6th House</CardTitle>
                  <CardDescription>Defeat to Rival</CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <p>
                    The 6th house represents obstacles, enemies, and competition. In cricket predictions, it signifies
                    the defeat of the opponent team.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-purple-200 dark:border-purple-800">
                <CardHeader className="pb-2 bg-purple-50 dark:bg-purple-950/20">
                  <CardTitle>11th House</CardTitle>
                  <CardDescription>Success in Competition</CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <p>
                    The 11th house represents gains, fulfillment of desires, and success. In cricket predictions, it
                    signifies victory in the match.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h3>The KP Rule for Cricket Match Prediction</h3>

            <div className="bg-purple-50 dark:bg-purple-950/20 p-6 rounded-lg mb-6 not-prose">
              <p className="font-medium mb-2">The Winning Formula:</p>
              <p>
                If the cuspal sub lord of 6 (defeat to rival) and 11 (success in competition) be the significator of 1,
                2, 3, 6, 10 or 11 and in connection with 6 or 11, the team under query will win the competition.
              </p>
              <p className="font-medium mb-2 mt-4">The Losing Formula:</p>
              <p>
                If the cuspal sub lord signifies 4, 5, 7, 8, 9 or 12 and in connection with 5 or 12, the team under
                query will not win the competition.
              </p>
            </div>

            <h3>Toss Prediction in Cricket</h3>

            <p>For predicting the toss winner, we analyze the ascendant (1st house) and its strength:</p>

            <ul>
              <li>The 1st house (ascendant) represents the team batting first</li>
              <li>The 7th house (descendant) represents the team batting second</li>
              <li>The relative strengths of these houses and their lords help predict the toss winner</li>
            </ul>

            <h3>Factors Affecting Prediction Accuracy</h3>

            <p>Several factors can influence the accuracy of cricket predictions using KP astrology:</p>

            <ol>
              <li>The accuracy of the match time and venue details</li>
              <li>The precision of astronomical calculations</li>
              <li>The correct interpretation of sub-lords and significators</li>
              <li>External factors like weather conditions and player injuries</li>
            </ol>
          </div>
        </TabsContent>

        <TabsContent value="examples" className="space-y-6">
          <div className="prose dark:prose-invert max-w-none">
            <h2>Example Cricket Match Predictions Using KP Astrology</h2>

            <p>
              Let's examine some example predictions to understand how KP astrology principles are applied to cricket
              matches.
            </p>

            <h3>Example 1: India vs. Australia</h3>

            <div className="bg-white dark:bg-gray-950 border rounded-lg p-6 mb-6 not-prose">
              <h4 className="text-lg font-medium mb-2">Match Details:</h4>
              <ul className="space-y-1 mb-4">
                <li>
                  <span className="font-medium">Teams:</span> India vs. Australia
                </li>
                <li>
                  <span className="font-medium">Date:</span> May 20, 2025
                </li>
                <li>
                  <span className="font-medium">Time:</span> 14:30 IST
                </li>
                <li>
                  <span className="font-medium">Venue:</span> Mumbai, India
                </li>
              </ul>

              <h4 className="text-lg font-medium mb-2">Astrological Analysis:</h4>
              <ul className="space-y-2 mb-4">
                <li>
                  <span className="font-medium">Ascendant:</span> Leo
                  <ul className="ml-4 mt-1">
                    <li>Ascendant lord: Sun</li>
                    <li>Constellation lord: Ketu</li>
                    <li>Sub-lord: Venus</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">6th House Cusp:</span> Capricorn
                  <ul className="ml-4 mt-1">
                    <li>House lord: Saturn</li>
                    <li>Constellation lord: Sun</li>
                    <li>Sub-lord: Mercury</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">11th House Cusp:</span> Gemini
                  <ul className="ml-4 mt-1">
                    <li>House lord: Mercury</li>
                    <li>Constellation lord: Rahu</li>
                    <li>Sub-lord: Jupiter</li>
                  </ul>
                </li>
              </ul>

              <h4 className="text-lg font-medium mb-2">Significators:</h4>
              <ul className="space-y-1 mb-4">
                <li>Mercury (6th house sub-lord) is a significator of houses 3, 6, and 11</li>
                <li>Jupiter (11th house sub-lord) is a significator of houses 1, 6, and 10</li>
              </ul>

              <h4 className="text-lg font-medium mb-2">Prediction:</h4>
              <p className="mb-2">
                Since the sub-lords of houses 6 and 11 are significators of favorable houses (1, 3, 6, 10, 11) and are
                connected with houses 6 and 11, India (the team under query) is predicted to win the match.
              </p>
              <p>
                <span className="font-medium">Confidence:</span> 75%
              </p>
            </div>

            <h3>Example 2: England vs. South Africa</h3>

            <div className="bg-white dark:bg-gray-950 border rounded-lg p-6 mb-6 not-prose">
              <h4 className="text-lg font-medium mb-2">Match Details:</h4>
              <ul className="space-y-1 mb-4">
                <li>
                  <span className="font-medium">Teams:</span> England vs. South Africa
                </li>
                <li>
                  <span className="font-medium">Date:</span> May 15, 2025
                </li>
                <li>
                  <span className="font-medium">Time:</span> 11:00 BST
                </li>
                <li>
                  <span className="font-medium">Venue:</span> London, England
                </li>
              </ul>

              <h4 className="text-lg font-medium mb-2">Astrological Analysis:</h4>
              <ul className="space-y-2 mb-4">
                <li>
                  <span className="font-medium">Ascendant:</span> Virgo
                  <ul className="ml-4 mt-1">
                    <li>Ascendant lord: Mercury</li>
                    <li>Constellation lord: Moon</li>
                    <li>Sub-lord: Mars</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">6th House Cusp:</span> Aquarius
                  <ul className="ml-4 mt-1">
                    <li>House lord: Saturn</li>
                    <li>Constellation lord: Venus</li>
                    <li>Sub-lord: Saturn</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">11th House Cusp:</span> Cancer
                  <ul className="ml-4 mt-1">
                    <li>House lord: Moon</li>
                    <li>Constellation lord: Saturn</li>
                    <li>Sub-lord: Venus</li>
                  </ul>
                </li>
              </ul>

              <h4 className="text-lg font-medium mb-2">Significators:</h4>
              <ul className="space-y-1 mb-4">
                <li>Saturn (6th house sub-lord) is a significator of houses 5, 6, and 12</li>
                <li>Venus (11th house sub-lord) is a significator of houses 4, 8, and 9</li>
              </ul>

              <h4 className="text-lg font-medium mb-2">Prediction:</h4>
              <p className="mb-2">
                Since the sub-lords of houses 6 and 11 are significators of unfavorable houses (4, 5, 8, 9, 12) and are
                connected with houses 5 and 12, England (the team under query) is predicted to lose the match.
              </p>
              <p>
                <span className="font-medium">Confidence:</span> 60%
              </p>
            </div>

            <h3>Practical Tips for Applying KP Astrology to Cricket</h3>

            <ol>
              <li>
                <strong>Accurate Time and Location:</strong> Always use the exact match start time and venue for
                calculating the horoscope.
              </li>
              <li>
                <strong>Focus on Sub-Lords:</strong> The sub-lords of house cusps are the most important factors in KP
                predictions.
              </li>
              <li>
                <strong>Check Multiple Factors:</strong> Don't rely on a single astrological factor; consider all
                relevant houses and significators.
              </li>
              <li>
                <strong>Track Your Predictions:</strong> Keep a record of your predictions to refine your understanding
                and improve accuracy over time.
              </li>
              <li>
                <strong>Consider External Factors:</strong> Remember that astrology is one of many factors that can
                influence a match outcome.
              </li>
            </ol>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
