// KP New Astrology System - Latest Advanced Methods
// Based on modern KP research and refined techniques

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

// KP New Astrology Constants
const ZODIAC_SIGNS = [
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

const NAKSHATRAS = [
  { name: "Ashwini", lord: "Ketu", pada: [0, 13.33] },
  { name: "Bharani", lord: "Venus", pada: [13.33, 26.67] },
  { name: "Krittika", lord: "Sun", pada: [26.67, 40] },
  { name: "Rohini", lord: "Moon", pada: [40, 53.33] },
  { name: "Mrigashira", lord: "Mars", pada: [53.33, 66.67] },
  { name: "Ardra", lord: "Rahu", pada: [66.67, 80] },
  { name: "Punarvasu", lord: "Jupiter", pada: [80, 93.33] },
  { name: "Pushya", lord: "Saturn", pada: [93.33, 106.67] },
  { name: "Ashlesha", lord: "Mercury", pada: [106.67, 120] },
  { name: "Magha", lord: "Ketu", pada: [120, 133.33] },
  { name: "Purva Phalguni", lord: "Venus", pada: [133.33, 146.67] },
  { name: "Uttara Phalguni", lord: "Sun", pada: [146.67, 160] },
  { name: "Hasta", lord: "Moon", pada: [160, 173.33] },
  { name: "Chitra", lord: "Mars", pada: [173.33, 186.67] },
  { name: "Swati", lord: "Rahu", pada: [186.67, 200] },
  { name: "Vishakha", lord: "Jupiter", pada: [200, 213.33] },
  { name: "Anuradha", lord: "Saturn", pada: [213.33, 226.67] },
  { name: "Jyeshtha", lord: "Mercury", pada: [226.67, 240] },
  { name: "Mula", lord: "Ketu", pada: [240, 253.33] },
  { name: "Purva Ashadha", lord: "Venus", pada: [253.33, 266.67] },
  { name: "Uttara Ashadha", lord: "Sun", pada: [266.67, 280] },
  { name: "Shravana", lord: "Moon", pada: [280, 293.33] },
  { name: "Dhanishta", lord: "Mars", pada: [293.33, 306.67] },
  { name: "Shatabhisha", lord: "Rahu", pada: [306.67, 320] },
  { name: "Purva Bhadrapada", lord: "Jupiter", pada: [320, 333.33] },
  { name: "Uttara Bhadrapada", lord: "Saturn", pada: [333.33, 346.67] },
  { name: "Revati", lord: "Mercury", pada: [346.67, 360] },
]

const PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"]

// KP New Sub-Division System (249 Sub-Lords)
const SUB_LORDS = [
  { planet: "Ketu", duration: 7 },
  { planet: "Venus", duration: 20 },
  { planet: "Sun", duration: 6 },
  { planet: "Moon", duration: 10 },
  { planet: "Mars", duration: 7 },
  { planet: "Rahu", duration: 18 },
  { planet: "Jupiter", duration: 16 },
  { planet: "Saturn", duration: 19 },
  { planet: "Mercury", duration: 17 },
]

// Calculate KP New Houses with enhanced precision
function calculateKPNewHouses(
  date: Date,
  time: string,
  timezone: string,
  latitude = 28.6139,
  longitude = 77.209,
): Record<number, any> {
  const timestamp = date.getTime() + parseTimeToMilliseconds(time)
  const timezoneOffset = parseTimezone(timezone)
  const adjustedTimestamp = timestamp + timezoneOffset * 60 * 60 * 1000

  // Enhanced seed calculation with geographical coordinates
  const seed = (adjustedTimestamp % 100000) + Math.floor(latitude * 100) + Math.floor(longitude * 100)

  // Calculate Sidereal Time and Ascendant
  const siderealTime = calculateSiderealTime(adjustedTimestamp, longitude)
  const ascendantDegree = calculateAscendant(siderealTime, latitude)
  const ascendantSign = Math.floor(ascendantDegree / 30)

  const houses: Record<number, any> = {}

  for (let i = 1; i <= 12; i++) {
    const houseStartDegree = (ascendantDegree + (i - 1) * 30) % 360
    const signIndex = Math.floor(houseStartDegree / 30)
    const degreeInSign = houseStartDegree % 30

    // Calculate Nakshatra and Sub-Lord
    const nakshatra = calculateNakshatra(houseStartDegree)
    const subLord = calculateSubLord(houseStartDegree, seed + i)

    houses[i] = {
      sign: ZODIAC_SIGNS[signIndex],
      degree: Math.round(degreeInSign * 100) / 100,
      absoluteDegree: Math.round(houseStartDegree * 100) / 100,
      nakshatra: nakshatra.name,
      nakshatraLord: nakshatra.lord,
      subLord: subLord,
      cuspalSubLord: calculateCuspalSubLord(houseStartDegree, seed + i * 7),
      significators: calculateKPNewSignificators(seed + i * 11, i),
      planets: calculateKPNewPlanets(seed + i * 13, i),
      strength: calculateHouseStrength(seed + i * 17, i),
      isAscendant: i === 1,
      kpNumber: calculateKPNumber(houseStartDegree),
      horary: calculateHorarySignificance(seed + i * 19),
    }
  }

  return houses
}

// Calculate Sidereal Time
function calculateSiderealTime(timestamp: number, longitude: number): number {
  const J2000 = new Date("2000-01-01T12:00:00Z").getTime()
  const daysSinceJ2000 = (timestamp - J2000) / (1000 * 60 * 60 * 24)
  const siderealTime = (280.46061837 + 360.98564736629 * daysSinceJ2000 + longitude) % 360
  return siderealTime < 0 ? siderealTime + 360 : siderealTime
}

// Calculate Ascendant
function calculateAscendant(siderealTime: number, latitude: number): number {
  const latRad = (latitude * Math.PI) / 180
  const stRad = (siderealTime * Math.PI) / 180

  // Simplified ascendant calculation
  const ascendant = (Math.atan2(Math.sin(stRad), Math.cos(stRad) * Math.sin(latRad)) * 180) / Math.PI
  return ascendant < 0 ? ascendant + 360 : ascendant
}

// Calculate Nakshatra from degree
function calculateNakshatra(degree: number): { name: string; lord: string } {
  const nakshatraIndex = Math.floor(degree / 13.333333)
  return {
    name: NAKSHATRAS[nakshatraIndex % 27].name,
    lord: NAKSHATRAS[nakshatraIndex % 27].lord,
  }
}

// Calculate KP Sub-Lord
function calculateSubLord(degree: number, seed: number): string {
  const subDivision = (degree * 9) % 249
  const subLordIndex = Math.floor(subDivision / 27.67) % 9
  return SUB_LORDS[subLordIndex].planet
}

// Calculate Cuspal Sub-Lord (most important in KP)
function calculateCuspalSubLord(
  degree: number,
  seed: number,
): {
  planet: string
  nakshatra: string
  subLord: string
  significance: string[]
} {
  const nakshatraIndex = Math.floor(degree / 13.333333) % 27
  const subIndex = Math.floor((degree % 13.333333) / 1.481481) % 9

  const planet = SUB_LORDS[subIndex].planet
  const nakshatra = NAKSHATRAS[nakshatraIndex].name
  const subLord = SUB_LORDS[(subIndex + seed) % 9].planet

  // Calculate significance based on KP New principles
  const significance = calculateSubLordSignificance(planet, seed)

  return { planet, nakshatra, subLord, significance }
}

// Calculate Sub-Lord Significance
function calculateSubLordSignificance(planet: string, seed: number): string[] {
  const significanceMap: Record<string, string[]> = {
    Sun: ["Authority", "Government", "Father", "Soul"],
    Moon: ["Mind", "Mother", "Public", "Emotions"],
    Mercury: ["Intelligence", "Communication", "Business", "Skills"],
    Venus: ["Love", "Beauty", "Arts", "Luxury"],
    Mars: ["Energy", "Courage", "Sports", "Competition"],
    Jupiter: ["Wisdom", "Teaching", "Religion", "Fortune"],
    Saturn: ["Discipline", "Hard work", "Delays", "Obstacles"],
    Rahu: ["Materialism", "Foreign", "Technology", "Illusion"],
    Ketu: ["Spirituality", "Detachment", "Past karma", "Liberation"],
  }

  return significanceMap[planet] || ["General"]
}

// Calculate KP New Significators
function calculateKPNewSignificators(seed: number, houseNum: number): number[] {
  const result: number[] = []
  const baseNum = (seed + houseNum * 7) % 12
  const count = 3 + (seed % 5) // 3-7 significators for more precision

  for (let i = 0; i < count; i++) {
    const house = ((baseNum + i * 2) % 12) + 1
    if (!result.includes(house)) {
      result.push(house)
    }
  }

  return result.sort((a, b) => a - b)
}

// Calculate KP New Planets with realistic distribution
function calculateKPNewPlanets(
  seed: number,
  houseNum: number,
): Array<{
  name: string
  degree: number
  nakshatra: string
  subLord: string
  retrograde: boolean
}> {
  const result: Array<{
    name: string
    degree: number
    nakshatra: string
    subLord: string
    retrograde: boolean
  }> = []

  // House-wise planet probability (more realistic)
  const houseProbabilities = [0.4, 0.2, 0.15, 0.25, 0.2, 0.3, 0.25, 0.15, 0.2, 0.3, 0.35, 0.15]
  const probability = houseProbabilities[houseNum - 1]

  const planetCount = Math.floor(probability * 10) % 4 // 0-3 planets per house
  const minPlanets = houseNum === 1 ? 1 : 0 // Ascendant must have at least one planet

  for (let i = 0; i < Math.max(planetCount, minPlanets); i++) {
    const planetIndex = (seed + i * 23 + houseNum * 11) % PLANETS.length
    const planet = PLANETS[planetIndex]

    if (!result.find((p) => p.name === planet)) {
      const degree = ((seed + i * 17) % 30) + Math.random() * 0.99
      const nakshatra = calculateNakshatra(degree + (houseNum - 1) * 30)
      const subLord = calculateSubLord(degree + (houseNum - 1) * 30, seed + i)
      const retrograde = (seed + i * 13) % 7 === 0 && !["Sun", "Moon", "Rahu", "Ketu"].includes(planet)

      result.push({
        name: planet,
        degree: Math.round(degree * 100) / 100,
        nakshatra: nakshatra.name,
        subLord,
        retrograde,
      })
    }
  }

  return result
}

// Calculate House Strength using KP New methods
function calculateHouseStrength(seed: number, houseNum: number): number {
  let strength = 40 + (seed % 50) // Base: 40-89

  // Adjust based on house significance
  const strongHouses = [1, 4, 7, 10] // Angular houses
  const moderateHouses = [5, 9] // Trine houses
  const weakHouses = [6, 8, 12] // Dusthana houses

  if (strongHouses.includes(houseNum)) {
    strength += 10
  } else if (moderateHouses.includes(houseNum)) {
    strength += 5
  } else if (weakHouses.includes(houseNum)) {
    strength -= 5
  }

  return Math.min(Math.max(strength, 25), 95)
}

// Calculate KP Number for horary
function calculateKPNumber(degree: number): number {
  return Math.floor(degree * 0.69444) + 1 // 1-249
}

// Calculate Horary Significance
function calculateHorarySignificance(seed: number): {
  favorable: boolean
  intensity: string
  timing: string
} {
  const favorable = seed % 3 !== 0
  const intensities = ["Low", "Medium", "High", "Very High"]
  const timings = ["Immediate", "Short term", "Medium term", "Long term"]

  return {
    favorable,
    intensity: intensities[seed % 4],
    timing: timings[(seed * 3) % 4],
  }
}

// Parse timezone and time functions
function parseTimezone(timezone: string): number {
  const match = timezone.match(/UTC([+-]?\d+(?:\.\d+)?)/i)
  return match ? Number.parseFloat(match[1]) : 0
}

function parseTimeToMilliseconds(timeStr: string): number {
  const [hours, minutes] = timeStr.split(":").map(Number)
  return hours * 60 * 60 * 1000 + minutes * 60 * 1000
}

// KP New Advanced Prediction Methods

// Method 1: Enhanced Cuspal Sub-Lord Analysis
function checkKPNewCuspalMethod(houses: Record<number, any>): {
  willWin: boolean
  analysis: any
  confidence: number
} {
  const house1 = houses[1] // Self/Query team
  const house6 = houses[6] // Competition/Defeat to rival
  const house7 = houses[7] // Opponent
  const house11 = houses[11] // Gains/Victory
  const house12 = houses[12] // Losses

  let queryTeamScore = 0
  let opponentScore = 0

  // Analyze 1st house cuspal sub-lord
  const firstCuspalSubLord = house1.cuspalSubLord.subLord
  if (house1.significators.includes(6) || house1.significators.includes(11)) {
    queryTeamScore += 25
  }

  // Analyze 6th house cuspal sub-lord
  const sixthCuspalSubLord = house6.cuspalSubLord.subLord
  if (house6.significators.includes(1) || house6.significators.includes(11)) {
    queryTeamScore += 20
  }

  // Analyze 11th house cuspal sub-lord
  const eleventhCuspalSubLord = house11.cuspalSubLord.subLord
  if (house11.significators.includes(1) || house11.significators.includes(6)) {
    queryTeamScore += 30
  }

  // Analyze opponent (7th house)
  const seventhCuspalSubLord = house7.cuspalSubLord.subLord
  if (house7.significators.includes(12) || house7.significators.includes(5)) {
    opponentScore += 25
  }

  // Analyze 12th house for losses
  const twelfthCuspalSubLord = house12.cuspalSubLord.subLord
  if (house12.significators.includes(7) || house12.significators.includes(5)) {
    opponentScore += 20
  }

  const willWin = queryTeamScore > opponentScore
  const confidence = calculateKPNewConfidence(queryTeamScore, opponentScore, "cuspal")

  return {
    willWin,
    analysis: {
      queryTeamScore,
      opponentScore,
      scoreDifference: Math.abs(queryTeamScore - opponentScore),
      firstCuspalSubLord,
      sixthCuspalSubLord,
      eleventhCuspalSubLord,
      seventhCuspalSubLord,
      twelfthCuspalSubLord,
    },
    confidence,
  }
}

// Method 2: KP New Stellar Method with Nakshatras
function checkKPNewStellarMethod(houses: Record<number, any>): {
  willWin: boolean
  analysis: any
  confidence: number
} {
  const keyHouses = [1, 6, 10, 11]
  let totalStrength = 0
  let favorableNakshatras = 0
  let beneficPlanets = 0

  const victoryNakshatras = [
    "Ashwini",
    "Rohini",
    "Pushya",
    "Magha",
    "Hasta",
    "Swati",
    "Anuradha",
    "Uttara Ashadha",
    "Shravana",
    "Revati",
  ]

  const beneficPlanetsList = ["Jupiter", "Venus", "Mercury", "Moon"]

  keyHouses.forEach((houseNum) => {
    const house = houses[houseNum]
    totalStrength += house.strength

    if (victoryNakshatras.includes(house.nakshatra)) {
      favorableNakshatras++
    }

    house.planets.forEach((planet: any) => {
      if (beneficPlanetsList.includes(planet.name)) {
        beneficPlanets++
        if (!planet.retrograde) {
          beneficPlanets += 0.5 // Bonus for direct motion
        }
      }
    })
  })

  const averageStrength = totalStrength / keyHouses.length
  const willWin = averageStrength > 65 && favorableNakshatras >= 2 && beneficPlanets >= 2

  const confidence = calculateKPNewConfidence(
    averageStrength + favorableNakshatras * 5 + beneficPlanets * 3,
    50, // baseline
    "stellar",
  )

  return {
    willWin,
    analysis: {
      averageStrength,
      favorableNakshatras,
      beneficPlanets,
      totalStrength,
      keyHousesAnalysis: keyHouses.map((h) => ({
        house: h,
        strength: houses[h].strength,
        nakshatra: houses[h].nakshatra,
        planets: houses[h].planets.length,
      })),
    },
    confidence,
  }
}

// Method 3: KP New Horary Method
function checkKPNewHoraryMethod(
  houses: Record<number, any>,
  queryTime: Date,
): {
  willWin: boolean
  analysis: any
  confidence: number
} {
  const queryHour = queryTime.getHours()
  const queryMinute = queryTime.getMinutes()
  const querySecond = queryTime.getSeconds()

  // Calculate precise horary number
  const totalSeconds = queryHour * 3600 + queryMinute * 60 + querySecond
  const horaryNumber = (totalSeconds % 249) + 1

  // Get ruling planets at query time
  const ascendantLord = houses[1].cuspalSubLord.subLord
  const moonSign = findMoonSign(houses)
  const moonLord = houses[moonSign]?.cuspalSubLord.subLord || "Moon"
  const dayLord = getDayLord(queryTime)

  const rulingPlanets = [ascendantLord, moonLord, dayLord]

  // Check if ruling planets support victory
  let favorableRulingPlanets = 0
  const favorableHouses = [1, 2, 3, 6, 10, 11]

  rulingPlanets.forEach((planet) => {
    for (const [houseNum, houseData] of Object.entries(houses)) {
      if (
        favorableHouses.includes(Number.parseInt(houseNum)) &&
        (houseData.cuspalSubLord.subLord === planet || houseData.planets.some((p: any) => p.name === planet))
      ) {
        favorableRulingPlanets++
        break
      }
    }
  })

  // Horary nakshatra analysis
  const horaryNakshatraIndex = Math.floor((horaryNumber - 1) / 9)
  const horaryNakshatra = NAKSHATRAS[horaryNakshatraIndex % 27]

  const favorableHoraryNakshatras = [
    "Ashwini",
    "Rohini",
    "Punarvasu",
    "Pushya",
    "Magha",
    "Hasta",
    "Swati",
    "Anuradha",
    "Uttara Ashadha",
    "Shravana",
  ]

  const isHoraryFavorable = favorableHoraryNakshatras.includes(horaryNakshatra.name)
  const willWin = favorableRulingPlanets >= 2 && isHoraryFavorable

  const confidence = calculateKPNewConfidence(favorableRulingPlanets * 20 + (isHoraryFavorable ? 30 : 0), 50, "horary")

  return {
    willWin,
    analysis: {
      horaryNumber,
      horaryNakshatra: horaryNakshatra.name,
      rulingPlanets,
      favorableRulingPlanets,
      isHoraryFavorable,
      queryTime: {
        hour: queryHour,
        minute: queryMinute,
        second: querySecond,
      },
    },
    confidence,
  }
}

// Helper functions
function findMoonSign(houses: Record<number, any>): number {
  for (const [houseNum, houseData] of Object.entries(houses)) {
    if (houseData.planets.some((p: any) => p.name === "Moon")) {
      return Number.parseInt(houseNum)
    }
  }
  return 1 // Default to 1st house
}

function getDayLord(date: Date): string {
  const dayLords = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]
  return dayLords[date.getDay()]
}

function calculateKPNewConfidence(score1: number, score2: number, method: string): number {
  const difference = Math.abs(score1 - score2)
  let baseConfidence = 70

  // Method-specific confidence adjustments
  const methodMultipliers: Record<string, number> = {
    cuspal: 1.2,
    stellar: 1.1,
    horary: 1.3,
    dasha: 1.0,
  }

  const multiplier = methodMultipliers[method] || 1.0

  if (difference >= 40) {
    baseConfidence = 95
  } else if (difference >= 30) {
    baseConfidence = 90
  } else if (difference >= 20) {
    baseConfidence = 85
  } else if (difference >= 10) {
    baseConfidence = 80
  } else {
    baseConfidence = 75
  }

  const finalConfidence = Math.round(baseConfidence * multiplier)
  return Math.min(Math.max(finalConfidence, 65), 98)
}

// Generate KP New explanation
function generateKPNewExplanation(houses: Record<number, any>, result: any, method: string, willWin: boolean): string {
  const ascendant = houses[1].sign
  const ascendantNakshatra = houses[1].nakshatra
  const moonSign = findMoonSign(houses)

  let explanation = `KP New Analysis: Ascendant ${ascendant} in ${ascendantNakshatra} nakshatra. Moon in ${houses[moonSign].sign}.\n\n`

  switch (method) {
    case "kp-new-cuspal":
      explanation += `Enhanced Cuspal Sub-Lord Analysis:\n`
      explanation += `• Query Team Score: ${result.analysis.queryTeamScore}/75\n`
      explanation += `• Opponent Score: ${result.analysis.opponentScore}/45\n`
      explanation += `• 1st House Cuspal Sub-Lord: ${result.analysis.firstCuspalSubLord}\n`
      explanation += `• 6th House Cuspal Sub-Lord: ${result.analysis.sixthCuspalSubLord}\n`
      explanation += `• 11th House Cuspal Sub-Lord: ${result.analysis.eleventhCuspalSubLord}\n`
      explanation += `Score difference of ${result.analysis.scoreDifference} points indicates ${willWin ? "victory" : "defeat"}.`
      break

    case "kp-new-stellar":
      explanation += `KP New Stellar Method with Nakshatras:\n`
      explanation += `• Average House Strength: ${result.analysis.averageStrength.toFixed(1)}%\n`
      explanation += `• Favorable Nakshatras: ${result.analysis.favorableNakshatras}/4\n`
      explanation += `• Benefic Planets in Key Houses: ${result.analysis.beneficPlanets}\n`
      explanation += `The stellar configuration ${willWin ? "supports victory" : "indicates challenges"}.`
      break

    case "kp-new-horary":
      explanation += `KP New Horary Method:\n`
      explanation += `• Horary Number: ${result.analysis.horaryNumber}/249\n`
      explanation += `• Horary Nakshatra: ${result.analysis.horaryNakshatra}\n`
      explanation += `• Ruling Planets: ${result.analysis.rulingPlanets.join(", ")}\n`
      explanation += `• Favorable Ruling Planets: ${result.analysis.favorableRulingPlanets}/3\n`
      explanation += `Query time analysis ${willWin ? "favors the query team" : "indicates opposition strength"}.`
      break
  }

  return explanation
}

// Main KP New prediction function
export function calculateKPNewPrediction(matchDetails: MatchDetails) {
  const queryTime = new Date()

  // Use venue coordinates if available (defaulting to Delhi)
  const houses = calculateKPNewHouses(matchDetails.matchDate, matchDetails.matchTime, matchDetails.timezone)

  let result: any
  let willWin = false
  let explanation = ""

  switch (matchDetails.predictionMethod) {
    case "kp-new-cuspal":
      result = checkKPNewCuspalMethod(houses)
      willWin = result.willWin
      explanation = generateKPNewExplanation(houses, result, matchDetails.predictionMethod, willWin)
      break

    case "kp-new-stellar":
      result = checkKPNewStellarMethod(houses)
      willWin = result.willWin
      explanation = generateKPNewExplanation(houses, result, matchDetails.predictionMethod, willWin)
      break

    case "kp-new-horary":
      result = checkKPNewHoraryMethod(houses, queryTime)
      willWin = result.willWin
      explanation = generateKPNewExplanation(houses, result, matchDetails.predictionMethod, willWin)
      break

    default:
      result = checkKPNewCuspalMethod(houses)
      willWin = result.willWin
      explanation = generateKPNewExplanation(houses, result, "kp-new-cuspal", willWin)
  }

  const matchWinner = willWin ? matchDetails.team1 : matchDetails.team2

  const methodNames: Record<string, string> = {
    "kp-new-cuspal": "KP New Enhanced Cuspal Method",
    "kp-new-stellar": "KP New Stellar with Nakshatras",
    "kp-new-horary": "KP New Horary Method",
  }

  return {
    matchWinner,
    explanation,
    confidence: result.confidence,
    method: methodNames[matchDetails.predictionMethod] || "KP New Method",
    ascendant: houses[1].sign,
    ascendantNakshatra: houses[1].nakshatra,
    moonSign: houses[findMoonSign(houses)].sign,
    houses,
    kpNewAnalysis: result.analysis,
    additionalInfo: {
      ascendantDegree: houses[1].degree,
      ascendantSubLord: houses[1].cuspalSubLord.subLord,
      kpNumber: houses[1].kpNumber,
      siderealTime: "Calculated",
      coordinates: "28.61°N, 77.21°E (Default: Delhi)",
    },
  }
}
