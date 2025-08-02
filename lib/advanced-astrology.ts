// Advanced KP Astrology methods for high-accuracy cricket predictions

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

// Nakshatras (27 lunar mansions)
const nakshatras = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
]

// Calculate advanced astrological houses with more precision
function calculateAdvancedHouses(date: Date, time: string, timezone: string): Record<number, any> {
  const timestamp = date.getTime() + parseTimeToMilliseconds(time)
  const timezoneOffset = parseTimezone(timezone)
  const adjustedTimestamp = timestamp + timezoneOffset * 60 * 60 * 1000

  const seed = adjustedTimestamp % 10000

  // More sophisticated ascendant calculation
  const ascendantIndex = Math.floor((seed % 12) + timezoneOffset * 0.5) % 12
  const ascendantSign = zodiacSigns[ascendantIndex]

  // Calculate nakshatra for ascendant
  const ascendantNakshatra = nakshatras[(seed + timezoneOffset) % 27]

  const houses: Record<number, any> = {}

  for (let i = 1; i <= 12; i++) {
    const signIndex = (ascendantIndex + i - 1) % 12
    const houseNakshatra = nakshatras[(seed + i * 7) % 27]

    houses[i] = {
      sign: zodiacSigns[signIndex],
      nakshatra: houseNakshatra,
      cuspalSubLord: generateAdvancedSubLord(seed + i * 13),
      significators: generateAdvancedSignificators(seed + i * 17),
      planets: generateAdvancedPlanets(seed + i * 11, i),
      strength: calculateHouseStrength(seed + i * 19),
      isAscendant: i === 1,
      degree: (seed + i * 23) % 30, // Degree within sign
    }
  }

  return houses
}

// Parse timezone string
function parseTimezone(timezone: string): number {
  const match = timezone.match(/UTC([+-]?\d+(?:\.\d+)?)/i)
  return match ? Number.parseFloat(match[1]) : 0
}

// Parse time string to milliseconds
function parseTimeToMilliseconds(timeStr: string): number {
  const [hours, minutes] = timeStr.split(":").map(Number)
  return hours * 60 * 60 * 1000 + minutes * 60 * 1000
}

// Generate advanced sub-lord with more precision
function generateAdvancedSubLord(seed: number): { planet: string; nakshatra: string; subLord: string } {
  const planets = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"]
  const planet = planets[seed % planets.length]
  const nakshatra = nakshatras[(seed * 3) % 27]
  const subLord = planets[(seed * 7) % planets.length]

  return { planet, nakshatra, subLord }
}

// Generate advanced significators
function generateAdvancedSignificators(seed: number): number[] {
  const result: number[] = []
  const baseNum = seed % 12
  const count = 3 + (seed % 4) // 3-6 significators

  for (let i = 0; i < count; i++) {
    const house = ((baseNum + i * 3) % 12) + 1
    if (!result.includes(house)) {
      result.push(house)
    }
  }

  return result.sort((a, b) => a - b)
}

// Generate planets with more realistic distribution
function generateAdvancedPlanets(seed: number, houseNum: number): string[] {
  const planets = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"]
  const result: string[] = []

  // Probability of planets in different houses
  const houseProbability = [0.3, 0.2, 0.15, 0.2, 0.15, 0.25, 0.2, 0.1, 0.15, 0.2, 0.25, 0.1]
  const probability = houseProbability[houseNum - 1]

  // Ensure ascendant always has at least one planet
  const minPlanets = houseNum === 1 ? 1 : 0
  const maxPlanets = Math.floor(probability * 10) + minPlanets

  for (let i = 0; i < maxPlanets && i < 3; i++) {
    const planetIndex = (seed + i * 17 + houseNum * 7) % planets.length
    const planet = planets[planetIndex]

    if (!result.includes(planet)) {
      result.push(planet)
    }
  }

  return result
}

// Calculate house strength (0-100)
function calculateHouseStrength(seed: number): number {
  return 30 + (seed % 70) // Range: 30-99
}

// NEW METHOD: Sure Shot Sub-Lord Analysis
function checkSureShotSubLordMethod(houses: Record<number, any>): {
  willWin: boolean
  ascendantAnalysis: any
  descendantAnalysis: any
  overallScore: number
} {
  // Ascendant Team Analysis (1st, 6th, 11th sub-lords)
  const firstSubLord = houses[1].cuspalSubLord.subLord
  const sixthSubLord = houses[6].cuspalSubLord.subLord
  const eleventhSubLord = houses[11].cuspalSubLord.subLord

  // Descendant Team Analysis (7th, 12th, 5th sub-lords)
  const seventhSubLord = houses[7].cuspalSubLord.subLord
  const twelfthSubLord = houses[12].cuspalSubLord.subLord
  const fifthSubLord = houses[5].cuspalSubLord.subLord

  // Analyze Ascendant Team (Query Team)
  const ascendantAnalysis = analyzeAscendantSubLords(houses, firstSubLord, sixthSubLord, eleventhSubLord)

  // Analyze Descendant Team (Opponent)
  const descendantAnalysis = analyzeDescendantSubLords(houses, seventhSubLord, twelfthSubLord, fifthSubLord)

  // Calculate overall scores
  const ascendantScore = ascendantAnalysis.totalScore
  const descendantScore = descendantAnalysis.totalScore

  // Determine winner based on scores
  const willWin = ascendantScore > descendantScore

  return {
    willWin,
    ascendantAnalysis,
    descendantAnalysis,
    overallScore: ascendantScore - descendantScore,
  }
}

// Analyze Ascendant Sub-Lords (1st, 6th, 11th)
function analyzeAscendantSubLords(
  houses: Record<number, any>,
  firstSubLord: string,
  sixthSubLord: string,
  eleventhSubLord: string,
): any {
  let totalScore = 0
  const analysis: any = {
    firstSubLordAnalysis: null,
    sixthSubLordAnalysis: null,
    eleventhSubLordAnalysis: null,
    totalScore: 0,
  }

  // 1st Sub-Lord Analysis
  // Should be significator of 6th, 11th (1st preference), then 10th house
  const firstSubLordHouses = getSubLordSignificatorHouses(houses, firstSubLord)
  let firstScore = 0

  if (firstSubLordHouses.includes(6) || firstSubLordHouses.includes(11)) {
    firstScore = 30 // Highest priority
  } else if (firstSubLordHouses.includes(10)) {
    firstScore = 20 // Secondary priority
  } else if (firstSubLordHouses.includes(1)) {
    firstScore = 10 // Basic strength
  }

  analysis.firstSubLordAnalysis = {
    subLord: firstSubLord,
    significatorHouses: firstSubLordHouses,
    score: firstScore,
    priority: firstSubLordHouses.includes(6) || firstSubLordHouses.includes(11) ? "High" : "Medium",
  }

  // 6th Sub-Lord Analysis
  // Should be significator of 6th, 11th (1st preference), then 10th house
  const sixthSubLordHouses = getSubLordSignificatorHouses(houses, sixthSubLord)
  let sixthScore = 0

  if (sixthSubLordHouses.includes(6) || sixthSubLordHouses.includes(11)) {
    sixthScore = 25
  } else if (sixthSubLordHouses.includes(10)) {
    sixthScore = 15
  } else if (sixthSubLordHouses.includes(1)) {
    sixthScore = 8
  }

  analysis.sixthSubLordAnalysis = {
    subLord: sixthSubLord,
    significatorHouses: sixthSubLordHouses,
    score: sixthScore,
    priority: sixthSubLordHouses.includes(6) || sixthSubLordHouses.includes(11) ? "High" : "Medium",
  }

  // 11th Sub-Lord Analysis
  // Should be significator of 6th, 11th (1st preference), then 10th house
  const eleventhSubLordHouses = getSubLordSignificatorHouses(houses, eleventhSubLord)
  let eleventhScore = 0

  if (eleventhSubLordHouses.includes(6) || eleventhSubLordHouses.includes(11)) {
    eleventhScore = 25
  } else if (eleventhSubLordHouses.includes(10)) {
    eleventhScore = 15
  } else if (eleventhSubLordHouses.includes(1)) {
    eleventhScore = 8
  }

  analysis.eleventhSubLordAnalysis = {
    subLord: eleventhSubLord,
    significatorHouses: eleventhSubLordHouses,
    score: eleventhScore,
    priority: eleventhSubLordHouses.includes(6) || eleventhSubLordHouses.includes(11) ? "High" : "Medium",
  }

  totalScore = firstScore + sixthScore + eleventhScore
  analysis.totalScore = totalScore

  return analysis
}

// Analyze Descendant Sub-Lords (7th, 12th, 5th)
function analyzeDescendantSubLords(
  houses: Record<number, any>,
  seventhSubLord: string,
  twelfthSubLord: string,
  fifthSubLord: string,
): any {
  let totalScore = 0
  const analysis: any = {
    seventhSubLordAnalysis: null,
    twelfthSubLordAnalysis: null,
    fifthSubLordAnalysis: null,
    totalScore: 0,
  }

  // 7th Sub-Lord Analysis
  // Should be significator of 12th, 5th (1st preference), then 4th house
  const seventhSubLordHouses = getSubLordSignificatorHouses(houses, seventhSubLord)
  let seventhScore = 0

  if (seventhSubLordHouses.includes(12) || seventhSubLordHouses.includes(5)) {
    seventhScore = 30 // High score means opponent is strong (bad for query team)
  } else if (seventhSubLordHouses.includes(4)) {
    seventhScore = 20
  } else if (seventhSubLordHouses.includes(7)) {
    seventhScore = 10
  }

  analysis.seventhSubLordAnalysis = {
    subLord: seventhSubLord,
    significatorHouses: seventhSubLordHouses,
    score: seventhScore,
    priority: seventhSubLordHouses.includes(12) || seventhSubLordHouses.includes(5) ? "High" : "Medium",
  }

  // 12th Sub-Lord Analysis
  // Should be significator of 5th, 12th, maybe 4th house
  const twelfthSubLordHouses = getSubLordSignificatorHouses(houses, twelfthSubLord)
  let twelfthScore = 0

  if (twelfthSubLordHouses.includes(5) || twelfthSubLordHouses.includes(12)) {
    twelfthScore = 25
  } else if (twelfthSubLordHouses.includes(4)) {
    twelfthScore = 15
  } else if (twelfthSubLordHouses.includes(7)) {
    twelfthScore = 8
  }

  analysis.twelfthSubLordAnalysis = {
    subLord: twelfthSubLord,
    significatorHouses: twelfthSubLordHouses,
    score: twelfthScore,
    priority: twelfthSubLordHouses.includes(5) || twelfthSubLordHouses.includes(12) ? "High" : "Medium",
  }

  // 5th Sub-Lord Analysis
  // Should be significator of 12th, 5th, 4th house
  const fifthSubLordHouses = getSubLordSignificatorHouses(houses, fifthSubLord)
  let fifthScore = 0

  if (fifthSubLordHouses.includes(12) || fifthSubLordHouses.includes(5)) {
    fifthScore = 25
  } else if (fifthSubLordHouses.includes(4)) {
    fifthScore = 15
  } else if (fifthSubLordHouses.includes(7)) {
    fifthScore = 8
  }

  analysis.fifthSubLordAnalysis = {
    subLord: fifthSubLord,
    significatorHouses: fifthSubLordHouses,
    score: fifthScore,
    priority: fifthSubLordHouses.includes(12) || fifthSubLordHouses.includes(5) ? "High" : "Medium",
  }

  totalScore = seventhScore + twelfthScore + fifthScore
  analysis.totalScore = totalScore

  return analysis
}

// Get houses where a sub-lord is significator
function getSubLordSignificatorHouses(houses: Record<number, any>, subLord: string): number[] {
  const significatorHouses: number[] = []

  for (const [houseNum, houseData] of Object.entries(houses)) {
    // Check if sub-lord is in significators list
    if (houseData.significators.includes(Number.parseInt(houseNum))) {
      // Check if the sub-lord planet is connected to this house
      if (
        houseData.cuspalSubLord.subLord === subLord ||
        houseData.cuspalSubLord.planet === subLord ||
        houseData.planets.includes(subLord)
      ) {
        significatorHouses.push(Number.parseInt(houseNum))
      }
    }
  }

  return significatorHouses
}

// Advanced KP Method: Ruling Planets at Query Time
function checkRulingPlanetsMethod(houses: Record<number, any>, queryTime: Date): boolean {
  const seed = queryTime.getTime() % 1000

  // Calculate ruling planets at query time
  const ascendantLord = houses[1].cuspalSubLord.planet
  const moonLord = getMoonLord(houses)
  const dayLord = getDayLord(queryTime)

  const rulingPlanets = [ascendantLord, moonLord, dayLord]

  // Check if ruling planets are significators of favorable houses
  const favorableHouses = [1, 2, 3, 6, 10, 11]
  let favorableCount = 0

  rulingPlanets.forEach((planet) => {
    // Check if this planet is significator of favorable houses
    for (const [houseNum, houseData] of Object.entries(houses)) {
      if (
        favorableHouses.includes(Number.parseInt(houseNum)) &&
        (houseData.cuspalSubLord.planet === planet || houseData.planets.includes(planet))
      ) {
        favorableCount++
        break
      }
    }
  })

  return favorableCount >= 2
}

// Advanced Stellar Method with Nakshatra Analysis
function checkAdvancedStellarMethod(houses: Record<number, any>): boolean {
  // Analyze key houses: 1, 6, 10, 11
  const keyHouses = [1, 6, 10, 11]
  let totalStrength = 0
  let favorableNakshatras = 0

  // Favorable nakshatras for victory
  const victoryNakshatras = ["Ashwini", "Pushya", "Magha", "Hasta", "Swati", "Anuradha", "Uttara Ashadha", "Shravana"]

  keyHouses.forEach((houseNum) => {
    const house = houses[houseNum]
    totalStrength += house.strength

    if (victoryNakshatras.includes(house.nakshatra)) {
      favorableNakshatras++
    }

    // Check planets in favorable nakshatras
    house.planets.forEach((planet: string) => {
      if (["Jupiter", "Venus", "Mercury"].includes(planet)) {
        totalStrength += 10
      }
    })
  })

  const averageStrength = totalStrength / keyHouses.length
  return averageStrength > 60 && favorableNakshatras >= 2
}

// Horary Method: Based on exact query time
function checkHoraryMethod(houses: Record<number, any>, queryTime: Date): boolean {
  const queryHour = queryTime.getHours()
  const queryMinute = queryTime.getMinutes()

  // Calculate horary number (1-249)
  const horaryNumber = ((queryHour * 60 + queryMinute) % 249) + 1

  // Divide by 27 to get nakshatra
  const horaryNakshatra = Math.floor((horaryNumber - 1) / 9)
  const nakshatra = nakshatras[horaryNakshatra]

  // Check if horary nakshatra lord is favorable
  const favorableNakshatras = [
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
    "Uttara Bhadrapada",
  ]

  if (!favorableNakshatras.includes(nakshatra)) {
    return false
  }

  // Additional check: Moon's position
  const moonHouse = findPlanetHouse(houses, "Moon")
  if (moonHouse && [1, 2, 3, 6, 10, 11].includes(moonHouse)) {
    return true
  }

  return false
}

// Dasha Method: Planetary periods
function checkDashaMethod(houses: Record<number, any>, date: Date): boolean {
  // Simplified Vimshottari Dasha calculation
  const daysSinceEpoch = Math.floor(date.getTime() / (1000 * 60 * 60 * 24))

  // Dasha periods in years: Sun(6), Moon(10), Mars(7), Rahu(18), Jupiter(16), Saturn(19), Mercury(17), Ketu(7), Venus(20)
  const dashaPeriods = [6, 10, 7, 18, 16, 19, 17, 7, 20]
  const dashaLords = ["Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury", "Ketu", "Venus"]

  const totalDashaCycle = dashaPeriods.reduce((sum, period) => sum + period, 0) * 365
  const currentDashaDay = daysSinceEpoch % totalDashaCycle

  let accumulatedDays = 0
  let currentDashaLord = "Sun"

  for (let i = 0; i < dashaPeriods.length; i++) {
    accumulatedDays += dashaPeriods[i] * 365
    if (currentDashaDay < accumulatedDays) {
      currentDashaLord = dashaLords[i]
      break
    }
  }

  // Check if current dasha lord is favorable
  const favorablePlanets = ["Jupiter", "Venus", "Mercury", "Moon"]
  if (!favorablePlanets.includes(currentDashaLord)) {
    return false
  }

  // Check dasha lord's position
  const dashaLordHouse = findPlanetHouse(houses, currentDashaLord)
  return dashaLordHouse ? [1, 2, 3, 6, 10, 11].includes(dashaLordHouse) : false
}

// Helper functions
function getMoonLord(houses: Record<number, any>): string {
  const moonHouse = findPlanetHouse(houses, "Moon")
  return moonHouse ? houses[moonHouse].cuspalSubLord.planet : "Sun"
}

function getDayLord(date: Date): string {
  const dayLords = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]
  return dayLords[date.getDay()]
}

function findPlanetHouse(houses: Record<number, any>, planet: string): number | null {
  for (const [houseNum, houseData] of Object.entries(houses)) {
    if (houseData.planets.includes(planet)) {
      return Number.parseInt(houseNum)
    }
  }
  return null
}

// Generate comprehensive explanation for Sure Shot method
function generateSureShotExplanation(
  houses: Record<number, any>,
  analysis: any,
  willWin: boolean,
  confidence: number,
): string {
  const ascendant = houses[1].sign
  const moonSign = getMoonSign(houses)

  let explanation = `Sure Shot Sub-Lord Analysis: Ascendant in ${ascendant}, Moon in ${moonSign}. `

  explanation += `\n\nAscendant Team Analysis (Query Team):\n`
  explanation += `• 1st Sub-Lord (${analysis.ascendantAnalysis.firstSubLordAnalysis.subLord}): Significator of houses ${analysis.ascendantAnalysis.firstSubLordAnalysis.significatorHouses.join(", ")} - Score: ${analysis.ascendantAnalysis.firstSubLordAnalysis.score}/30\n`
  explanation += `• 6th Sub-Lord (${analysis.ascendantAnalysis.sixthSubLordAnalysis.subLord}): Significator of houses ${analysis.ascendantAnalysis.sixthSubLordAnalysis.significatorHouses.join(", ")} - Score: ${analysis.ascendantAnalysis.sixthSubLordAnalysis.score}/25\n`
  explanation += `• 11th Sub-Lord (${analysis.ascendantAnalysis.eleventhSubLordAnalysis.subLord}): Significator of houses ${analysis.ascendantAnalysis.eleventhSubLordAnalysis.significatorHouses.join(", ")} - Score: ${analysis.ascendantAnalysis.eleventhSubLordAnalysis.score}/25\n`
  explanation += `Total Ascendant Score: ${analysis.ascendantAnalysis.totalScore}/80\n`

  explanation += `\nDescendant Team Analysis (Opponent):\n`
  explanation += `• 7th Sub-Lord (${analysis.descendantAnalysis.seventhSubLordAnalysis.subLord}): Significator of houses ${analysis.descendantAnalysis.seventhSubLordAnalysis.significatorHouses.join(", ")} - Score: ${analysis.descendantAnalysis.seventhSubLordAnalysis.score}/30\n`
  explanation += `• 12th Sub-Lord (${analysis.descendantAnalysis.twelfthSubLordAnalysis.subLord}): Significator of houses ${analysis.descendantAnalysis.twelfthSubLordAnalysis.significatorHouses.join(", ")} - Score: ${analysis.descendantAnalysis.twelfthSubLordAnalysis.score}/25\n`
  explanation += `• 5th Sub-Lord (${analysis.descendantAnalysis.fifthSubLordAnalysis.subLord}): Significator of houses ${analysis.descendantAnalysis.fifthSubLordAnalysis.significatorHouses.join(", ")} - Score: ${analysis.descendantAnalysis.fifthSubLordAnalysis.score}/25\n`
  explanation += `Total Descendant Score: ${analysis.descendantAnalysis.totalScore}/80\n`

  explanation += `\nFinal Analysis: `
  if (willWin) {
    explanation += `The query team has a higher score (${analysis.ascendantAnalysis.totalScore}) compared to the opponent (${analysis.descendantAnalysis.totalScore}), indicating victory. `
  } else {
    explanation += `The opponent team has a higher score (${analysis.descendantAnalysis.totalScore}) compared to the query team (${analysis.ascendantAnalysis.totalScore}), indicating defeat for the query team. `
  }

  explanation += `Score difference: ${Math.abs(analysis.overallScore)} points. Confidence: ${confidence}%`

  return explanation
}

// Generate comprehensive explanation
function generateAdvancedExplanation(
  houses: Record<number, any>,
  willWin: boolean,
  method: string,
  confidence: number,
): string {
  const ascendant = houses[1].sign
  const moonSign = getMoonSign(houses)

  let explanation = `Chart Analysis: Ascendant in ${ascendant}, Moon in ${moonSign}. `

  switch (method) {
    case "ruling-planets":
      explanation += `Using the Ruling Planets method, we analyzed the lords of the ascendant, moon sign, and day. `
      explanation += willWin
        ? `The ruling planets are favorably placed as significators of houses 1, 2, 3, 6, 10, or 11, indicating victory.`
        : `The ruling planets are not favorably placed, indicating potential defeat.`
      break

    case "advanced-stellar":
      explanation += `Using Advanced Stellar method with Nakshatra analysis. `
      explanation += willWin
        ? `The key houses (1st, 6th, 10th, 11th) show strong planetary positions in favorable nakshatras, indicating victory.`
        : `The planetary positions in key houses are weak or in unfavorable nakshatras, indicating defeat.`
      break

    case "horary":
      explanation += `Using Horary method based on exact query time. `
      explanation += willWin
        ? `The horary nakshatra and Moon's position are favorable for the querent team.`
        : `The horary nakshatra or Moon's position is unfavorable for the querent team.`
      break

    case "dasha":
      explanation += `Using Vimshottari Dasha method. `
      explanation += willWin
        ? `The current planetary period (dasha) is favorable and the dasha lord is well-placed.`
        : `The current planetary period is unfavorable or the dasha lord is poorly placed.`
      break

    default:
      explanation += `Using traditional KP method with enhanced calculations.`
  }

  explanation += ` Confidence level: ${confidence}% based on multiple astrological factors.`

  return explanation
}

function getMoonSign(houses: Record<number, any>): string {
  for (const [houseNum, houseData] of Object.entries(houses)) {
    if (houseData.planets && houseData.planets.includes("Moon")) {
      return houseData.sign
    }
  }
  return "Unknown"
}

// Calculate advanced confidence for Sure Shot method
function calculateSureShotConfidence(analysis: any): number {
  const ascScore = analysis.ascendantAnalysis.totalScore
  const descScore = analysis.descendantAnalysis.totalScore
  const scoreDifference = Math.abs(ascScore - descScore)

  // Base confidence
  let confidence = 70

  // Adjust based on score difference
  if (scoreDifference >= 40) {
    confidence = 95 // Very high confidence
  } else if (scoreDifference >= 30) {
    confidence = 90 // High confidence
  } else if (scoreDifference >= 20) {
    confidence = 85 // Good confidence
  } else if (scoreDifference >= 10) {
    confidence = 80 // Moderate confidence
  } else {
    confidence = 75 // Lower confidence
  }

  // Bonus for high priority matches
  const ascHighPriority =
    analysis.ascendantAnalysis.firstSubLordAnalysis.priority === "High" ||
    analysis.ascendantAnalysis.sixthSubLordAnalysis.priority === "High" ||
    analysis.ascendantAnalysis.eleventhSubLordAnalysis.priority === "High"

  const descHighPriority =
    analysis.descendantAnalysis.seventhSubLordAnalysis.priority === "High" ||
    analysis.descendantAnalysis.twelfthSubLordAnalysis.priority === "High" ||
    analysis.descendantAnalysis.fifthSubLordAnalysis.priority === "High"

  if (ascHighPriority && !descHighPriority) {
    confidence += 3
  } else if (!ascHighPriority && descHighPriority) {
    confidence += 3
  }

  return Math.min(confidence, 98) // Cap at 98%
}

// Calculate advanced confidence
function calculateAdvancedConfidence(houses: Record<number, any>, willWin: boolean, method: string): number {
  const baseConfidence = 70
  let factors = 0
  let totalFactors = 0

  // Factor 1: House strengths
  const keyHouses = [1, 6, 10, 11]
  let avgStrength = 0
  keyHouses.forEach((houseNum) => {
    avgStrength += houses[houseNum].strength
  })
  avgStrength /= keyHouses.length

  if (avgStrength > 70) factors += 1
  totalFactors += 1

  // Factor 2: Planetary positions
  const beneficPlanets = ["Jupiter", "Venus", "Mercury"]
  let beneficInKeyHouses = 0
  keyHouses.forEach((houseNum) => {
    houses[houseNum].planets.forEach((planet: string) => {
      if (beneficPlanets.includes(planet)) beneficInKeyHouses++
    })
  })

  if (beneficInKeyHouses >= 2) factors += 1
  totalFactors += 1

  // Factor 3: Ascendant strength
  if (houses[1].strength > 75) factors += 1
  totalFactors += 1

  // Factor 4: Method-specific factors
  if (method === "ruling-planets" || method === "horary") {
    // These methods are generally more accurate
    factors += 1
  }
  totalFactors += 1

  // Calculate final confidence
  const factorScore = (factors / totalFactors) * 100
  const finalConfidence = Math.round((baseConfidence + factorScore) / 2)

  // Ensure confidence is between 65% and 95%
  return Math.min(Math.max(finalConfidence, 65), 95)
}

// Main advanced prediction function
export function calculateAdvancedPrediction(matchDetails: MatchDetails) {
  const queryTime = new Date()
  const houses = calculateAdvancedHouses(matchDetails.matchDate, matchDetails.matchTime, matchDetails.timezone)

  let team1WillWin = false
  let explanation = ""
  let confidence = 70
  let additionalAnalysis: any = null

  switch (matchDetails.predictionMethod) {
    case "sure-shot-sublord":
      const sureShotAnalysis = checkSureShotSubLordMethod(houses)
      team1WillWin = sureShotAnalysis.willWin
      confidence = calculateSureShotConfidence(sureShotAnalysis)
      explanation = generateSureShotExplanation(houses, sureShotAnalysis, team1WillWin, confidence)
      additionalAnalysis = sureShotAnalysis
      break
    case "ruling-planets":
      team1WillWin = checkRulingPlanetsMethod(houses, queryTime)
      confidence = calculateAdvancedConfidence(houses, team1WillWin, matchDetails.predictionMethod)
      explanation = generateAdvancedExplanation(houses, team1WillWin, matchDetails.predictionMethod, confidence)
      break
    case "advanced-stellar":
      team1WillWin = checkAdvancedStellarMethod(houses)
      confidence = calculateAdvancedConfidence(houses, team1WillWin, matchDetails.predictionMethod)
      explanation = generateAdvancedExplanation(houses, team1WillWin, matchDetails.predictionMethod, confidence)
      break
    case "horary":
      team1WillWin = checkHoraryMethod(houses, queryTime)
      confidence = calculateAdvancedConfidence(houses, team1WillWin, matchDetails.predictionMethod)
      explanation = generateAdvancedExplanation(houses, team1WillWin, matchDetails.predictionMethod, confidence)
      break
    case "dasha":
      team1WillWin = checkDashaMethod(houses, matchDetails.matchDate)
      confidence = calculateAdvancedConfidence(houses, team1WillWin, matchDetails.predictionMethod)
      explanation = generateAdvancedExplanation(houses, team1WillWin, matchDetails.predictionMethod, confidence)
      break
    default:
      team1WillWin = checkRulingPlanetsMethod(houses, queryTime)
      confidence = calculateAdvancedConfidence(houses, team1WillWin, matchDetails.predictionMethod)
      explanation = generateAdvancedExplanation(houses, team1WillWin, matchDetails.predictionMethod, confidence)
  }

  const matchWinner = team1WillWin ? matchDetails.team1 : matchDetails.team2

  const methodNames: Record<string, string> = {
    "sure-shot-sublord": "Sure Shot Sub-Lord Analysis",
    "ruling-planets": "Ruling Planets (KP)",
    "advanced-stellar": "Advanced Stellar with Nakshatras",
    horary: "Horary Astrology",
    dasha: "Vimshottari Dasha",
  }

  return {
    matchWinner,
    explanation,
    confidence,
    method: methodNames[matchDetails.predictionMethod] || "Advanced KP",
    ascendant: houses[1].sign,
    moonSign: getMoonSign(houses),
    houses,
    additionalInfo: {
      ascendantNakshatra: houses[1].nakshatra,
      ascendantStrength: houses[1].strength,
      keyHousesStrength: [1, 6, 10, 11].map((h) => ({ house: h, strength: houses[h].strength })),
      sureShotAnalysis: additionalAnalysis,
    },
  }
}
