import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "About KP Astrology Cricket Predictions",
  description: "Learn about the KP astrology system for cricket predictions",
}

export default function AboutPage() {
  return (
    <div className="container max-w-4xl py-12">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl font-bold mb-6">About KP Astrology Cricket Predictions</h1>

      <div className="prose dark:prose-invert max-w-none">
        <h2>What is KP Astrology?</h2>
        <p>
          Krishnamurti Paddhati (KP) is an advanced astrological system developed by the late Professor K.S.
          Krishnamurti. It's a refined predictive system that builds upon traditional Vedic astrology by introducing
          sub-lords and significators to make more precise predictions.
        </p>

        <h2>KP Astrology in Cricket Predictions</h2>
        <p>
          KP astrology can be applied to predict the outcomes of cricket matches by analyzing the positions of planets
          and their relationships with specific houses at the time of the match. The system focuses on cuspal sub-lords
          and their significators to determine which team is likely to win.
        </p>

        <h3>The Key Principles Used in Our Predictions:</h3>
        <ol>
          <li>
            <strong>House Analysis:</strong> In cricket predictions, we focus on the 6th house (defeat to rival) and the
            11th house (success in competition).
          </li>
          <li>
            <strong>Winning Conditions:</strong> If the cuspal sub lord of houses 6 and 11 are significators of houses
            1, 2, 3, 6, 10, or 11 and are connected with houses 6 or 11, the team under query will win the match.
          </li>
          <li>
            <strong>Losing Conditions:</strong> If they signify houses 4, 5, 7, 8, 9, or 12 and are connected with
            houses 5 or 12, the team under query will not win the match.
          </li>
          <li>
            <strong>Toss Prediction:</strong> The ascendant (1st house) represents the team batting first, while the
            descendant (7th house) represents the team batting second. The relative strengths of these houses help
            predict the toss winner.
          </li>
        </ol>

        <h2>How Our Prediction System Works</h2>
        <p>
          Our application takes the match details including date, time, and venue to calculate the planetary positions
          and house cusps for that specific moment. It then applies the KP principles to analyze the cuspal sub-lords
          and their significators to determine which team has the astrological advantage.
        </p>

        <p>
          The system also provides a confidence percentage based on the strength of the astrological indicators and an
          explanation of the key factors that influenced the prediction.
        </p>

        <h2>Disclaimer</h2>
        <p>
          While KP astrology has shown remarkable accuracy in many predictions, it's important to remember that
          astrology is not an exact science. Our predictions should be taken as guidance rather than absolute certainty.
          Many factors can influence the outcome of a cricket match, including player performance, weather conditions,
          and other variables that may not be reflected in the astrological calculations.
        </p>

        <p>
          This application is designed for entertainment and educational purposes. We encourage users to use these
          predictions responsibly and not for gambling or other activities that may cause financial or emotional harm.
        </p>
      </div>
    </div>
  )
}
