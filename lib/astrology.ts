// This is a simplified implementation of KP astrology calculations
// In a real application, you would need more complex astronomical calculations

type MatchDetails = {
  team1: string
  team2: string
  matchDate: Date
  matchTime: string
  timezone: string
  venue: string
  matchType: string
  predictionMethod: string
}

// Zodiac signs
const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
]

// Calculate astrological houses based on date, time and timezone
function calculateHouses(date: Date, time: string, timezone: string, method: string): Record<number, any> {
  // This is a simplified placeholder for actual astronomical calculations
  // In a real app, you would use an astronomy library or API

  const timestamp = date.getTime() + parseTimeToMilliseconds(time)
  const seed = timestamp % 1000

  // Generate pseudo-random ascendant sign
  const ascendantIndex = Math.floor((seed % 12) + (Number.parseFloat(timezone.replace("UTC", "")) || 0) * 2) % 12
  const ascendantSign = zodiacSigns[ascendantIndex]

  // Generate pseudo-random house positions for demonstration
  const houses: Record<number, any> = {}

  for (let i = 1; i <= 12; i++) {
    const signIndex = (ascendantIndex + i - 1) % 12

    houses[i] = {
      sign: zodiacSigns[signIndex],
      cuspalSubLord: generatePlanet(seed + i),
      significators: generateSignificators(seed + i * 10),
      planets: generatePlanetsInHouse(seed + i * 5, i),
      isAscendant: i === 1,
    }
  }

  return houses
}

// Parse time string to milliseconds
function parseTimeToMilliseconds(timeStr: string): number {
  const [hours, minutes] = timeStr.split(":").map(Number)
  return hours * 60 * 60 * 1000 + minutes * 60 * 1000
}

// Generate a planet name based on a seed
function generatePlanet(seed: number): string {
  const planets = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"]
  return planets[seed % planets.length]
}

// Generate planets in a house
function generatePlanetsInHouse(seed: number, houseNum: number): string[] {
  const planets = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"]
  const result: string[] = []

  // Determine how many planets to place in this house (0-2)
  const count = seed % 3

  // Special case: always put at least one planet in the ascendant (1st house)
  const minCount = houseNum === 1 ? 1 : 0

  for (let i = 0; i < Math.max(count, minCount); i++) {
    const planetIndex = (seed + i * 17) % planets.length
    const planet = planets[planetIndex]

    // Avoid duplicates
    if (!result.includes(planet)) {
      result.push(planet)
    }
  }

  return result
}

// Generate significator houses
function generateSignificators(seed: number): number[] {
  const result: number[] = []
  const baseNum = seed % 12

  // Generate 3-5 significator houses
  const count = 3 + (seed % 3)

  for (let i = 0; i < count; i++) {
    const house = ((baseNum + i) % 12) + 1
    if (!result.includes(house)) {
      result.push(house)
    }
  }

  return result
}

// Check if houses are favorable for winning using Cuspal Sub-Lord method
function checkCuspalMethod(houses: Record<number, any>): boolean {
  // Check if cuspal sub lords of houses 6 and 11 are significators of favorable houses
  const house6 = houses[6]
  const house11 = houses[11]

  // Check if they signify houses 1, 2, 3, 6, 10, or 11 (favorable)
  // and are connected with houses 6 or 11
  const favorableHouses = [1, 2, 3, 6, 10, 11]
  const unfavorableHouses = [4, 5, 7, 8, 9, 12]

  let favorable6 = false
  let favorable11 = false

  // Check house 6 significators
  for (const significator of house6.significators) {
    if (favorableHouses.includes(significator) && (significator === 6 || significator === 11)) {
      favorable6 = true
      break
    }
  }

  // Check house 11 significators
  for (const significator of house11.significators) {
    if (favorableHouses.includes(significator) && (significator === 6 || significator === 11)) {
      favorable11 = true
      break
    }
  }

  // Check unfavorable connections
  let unfavorable = false
  for (const significator of [...house6.significators, ...house11.significators]) {
    if (unfavorableHouses.includes(significator) && (significator === 5 || significator === 12)) {
      unfavorable = true
      break
    }
  }

  // Team will win if favorable and not unfavorable
  return (favorable6 || favorable11) && !unfavorable
}

// Check if houses are favorable for winning using Stellar method
function checkStellarMethod(houses: Record<number, any>): boolean {
  // In Stellar method, we analyze the planets in houses 1, 6, and 11
  const house1Planets = houses[1].planets || []
  const house6Planets = houses[6].planets || []
  const house11Planets = houses[11].planets || []

  // Favorable planets
  const favorablePlanets = ["Jupiter", "Venus", "Mercury", "Moon"]
  const unfavorablePlanets = ["Saturn", "Mars", "Rahu", "Ketu"]

  // Count favorable and unfavorable planets
  let favorableCount = 0
  let unfavorableCount = 0

  // Check house 1 (self)
  for (const planet of house1Planets) {
    if (favorablePlanets.includes(planet)) favorableCount++
    if (unfavorablePlanets.includes(planet)) unfavorableCount++
  }

  // Check house 6 (defeat to rival)
  for (const planet of house6Planets) {
    if (favorablePlanets.includes(planet)) favorableCount++
    if (unfavorablePlanets.includes(planet)) unfavorableCount++
  }

  // Check house 11 (gains, success)
  for (const planet of house11Planets) {
    if (favorablePlanets.includes(planet)) favorableCount++
    if (unfavorablePlanets.includes(planet)) unfavorableCount++
  }

  // Team will win if more favorable planets than unfavorable
  return favorableCount > unfavorableCount
}

// Check if houses are favorable for winning using Transit method
function checkTransitMethod(houses: Record<number, any>): boolean {
  // In Transit method, we analyze the transiting planets in key houses

  // Check if Jupiter or Venus is in houses 1, 6, 10, or 11
  const keyHouses = [1, 6, 10, 11]
  let hasPositiveTransit = false

  for (const houseNum of keyHouses) {
    const planets = houses[houseNum].planets || []
    if (planets.includes("Jupiter") || planets.includes("Venus")) {
      hasPositiveTransit = true
      break
    }
  }

  // Check if Saturn or Mars is in houses 8 or 12
  const negativeHouses = [8, 12]
  let hasNegativeTransit = false

  for (const houseNum of negativeHouses) {
    const planets = houses[houseNum].planets || []
    if (planets.includes("Saturn") || planets.includes("Mars")) {
      hasNegativeTransit = true
      break
    }
  }

  // Team will win if has positive transit and no negative transit
  return hasPositiveTransit && !hasNegativeTransit
}

// Generate explanation text based on prediction method
function generateExplanation(houses: Record<number, any>, willWin: boolean, method: string): string {
  if (method === "cuspal") {
    const house6 = houses[6]
    const house11 = houses[11]

    if (willWin) {
      return `The cuspal sub lord of the 6th house (${house6.cuspalSubLord}) is a significator of houses ${house6.significators.join(", ")}, and the cuspal sub lord of the 11th house (${house11.cuspalSubLord}) is a significator of houses ${house11.significators.join(", ")}. Since they signify favorable houses (1, 2, 3, 6, 10, 11) and are connected with houses 6 or 11, the team under query is predicted to win.`
    } else {
      return `The cuspal sub lord of the 6th house (${house6.cuspalSubLord}) is a significator of houses ${house6.significators.join(", ")}, and the cuspal sub lord of the 11th house (${house11.cuspalSubLord}) is a significator of houses ${house11.significators.join(", ")}. Since they signify unfavorable houses (4, 5, 7, 8, 9, 12) and are connected with houses 5 or 12, the team under query is predicted to lose.`
    }
  } else if (method === "stellar") {
    const house1Planets = houses[1].planets || []
    const house6Planets = houses[6].planets || []
    const house11Planets = houses[11].planets || []

    if (willWin) {
      return `Using the Stellar method, we analyzed the planets in key houses. House 1 contains ${house1Planets.join(", ") || "no planets"}, House 6 contains ${house6Planets.join(", ") || "no planets"}, and House 11 contains ${house11Planets.join(", ") || "no planets"}. The presence of favorable planets (Jupiter, Venus, Mercury, Moon) in these houses indicates a victory for the team under query.`
    } else {
      return `Using the Stellar method, we analyzed the planets in key houses. House 1 contains ${house1Planets.join(", ") || "no planets"}, House 6 contains ${house6Planets.join(", ") || "no planets"}, and House 11 contains ${house11Planets.join(", ") || "no planets"}. The presence of unfavorable planets (Saturn, Mars, Rahu, Ketu) in these houses indicates a defeat for the team under query.`
    }
  } else if (method === "transit") {
    if (willWin) {
      return `Using the Transit method, we analyzed the transiting planets in key houses. The presence of beneficial planets (Jupiter, Venus) in houses 1, 6, 10, or 11, and the absence of malefic planets (Saturn, Mars) in houses 8 or 12, indicates a victory for the team under query.`
    } else {
      return `Using the Transit method, we analyzed the transiting planets in key houses. The absence of beneficial planets (Jupiter, Venus) in houses 1, 6, 10, or 11, or the presence of malefic planets (Saturn, Mars) in houses 8 or 12, indicates a defeat for the team under query.`
    }
  }

  return "Prediction based on KP astrological principles."
}

// Calculate confidence percentage
function calculateConfidence(houses: Record<number, any>, willWin: boolean, method: string): number {
  // Base confidence level
  let baseConfidence = 65

  if (method === "cuspal") {
    const house6 = houses[6]
    const house11 = houses[11]

    let favorableCount = 0
    const totalCount = house6.significators.length + house11.significators.length

    const favorableHouses = willWin ? [1, 2, 3, 6, 10, 11] : [4, 5, 7, 8, 9, 12]

    // Count favorable significators
    for (const significator of [...house6.significators, ...house11.significators]) {
      if (favorableHouses.includes(significator)) {
        favorableCount++
      }
    }

    // Calculate confidence percentage
    baseConfidence = Math.round((favorableCount / totalCount) * 100)
  } else if (method === "stellar") {
    // Count favorable and unfavorable planets in key houses
    const keyHouses = [1, 6, 11]
    const favorablePlanets = ["Jupiter", "Venus", "Mercury", "Moon"]
    const unfavorablePlanets = ["Saturn", "Mars", "Rahu", "Ketu"]

    let favorableCount = 0
    let unfavorableCount = 0
    let totalCount = 0

    for (const houseNum of keyHouses) {
      const planets = houses[houseNum].planets || []
      totalCount += planets.length

      for (const planet of planets) {
        if (favorablePlanets.includes(planet)) favorableCount++
        if (unfavorablePlanets.includes(planet)) unfavorableCount++
      }
    }

    if (totalCount > 0) {
      if (willWin) {
        baseConfidence = Math.round((favorableCount / totalCount) * 100)
      } else {
        baseConfidence = Math.round((unfavorableCount / totalCount) * 100)
      }
    }
  } else if (method === "transit") {
    // Base confidence on the number of favorable/unfavorable transits
    const keyHouses = [1, 6, 10, 11]
    const negativeHouses = [8, 12]
    const beneficPlanets = ["Jupiter", "Venus"]
    const maleficPlanets = ["Saturn", "Mars"]

    let beneficCount = 0
    let maleficCount = 0

    for (const houseNum of keyHouses) {
      const planets = houses[houseNum].planets || []
      for (const planet of planets) {
        if (beneficPlanets.includes(planet)) beneficCount++
      }
    }

    for (const houseNum of negativeHouses) {
      const planets = houses[houseNum].planets || []
      for (const planet of planets) {
        if (maleficPlanets.includes(planet)) maleficCount++
      }
    }

    if (willWin) {
      baseConfidence = 60 + beneficCount * 5 - maleficCount * 5
    } else {
      baseConfidence = 60 + maleficCount * 5 - beneficCount * 5
    }
  }

  // Adjust confidence to be between 55% and 85%
  return Math.min(Math.max(baseConfidence, 55), 85)
}

// Get method display name
function getMethodDisplayName(method: string): string {
  switch (method) {
    case "cuspal":
      return "Cuspal Sub-Lord"
    case "stellar":
      return "Stellar Astrology"
    case "transit":
      return "Transit"
    default:
      return "KP Astrology"
  }
}

// Main prediction function
export function calculatePrediction(matchDetails: MatchDetails) {
  // Calculate houses based on match date, time and timezone
  const houses = calculateHouses(
    matchDetails.matchDate,
    matchDetails.matchTime,
    matchDetails.timezone,
    matchDetails.predictionMethod,
  )

  // Determine if team1 will win based on selected method
  let team1WillWin = false

  switch (matchDetails.predictionMethod) {
    case "cuspal":
      team1WillWin = checkCuspalMethod(houses)
      break
    case "stellar":
      team1WillWin = checkStellarMethod(houses)
      break
    case "transit":
      team1WillWin = checkTransitMethod(houses)
      break
    default:
      team1WillWin = checkCuspalMethod(houses)
  }

  // Predict match winner
  const matchWinner = team1WillWin ? matchDetails.team1 : matchDetails.team2

  // Generate explanation
  const explanation = generateExplanation(houses, team1WillWin, matchDetails.predictionMethod)

  // Calculate confidence
  const confidence = calculateConfidence(houses, team1WillWin, matchDetails.predictionMethod)

  // Get method display name
  const methodName = getMethodDisplayName(matchDetails.predictionMethod)

  // Get ascendant sign
  const ascendant = houses[1].sign

  return {
    matchWinner,
    explanation,
    confidence,
    method: methodName,
    ascendant,
    houses,
  }
}
