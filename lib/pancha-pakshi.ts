// Pancha Pakshi Cricket Prediction System
// Based on traditional South Indian Five Birds Astrology

type MatchInput = {
  team1Name: string
  team1Captain: string
  team1Players?: string[]
  team2Name: string
  team2Captain: string
  team2Players?: string[]
  matchDate: Date
  startTime: string
  endTime: string
  tossStartTime?: string
  tossEndTime?: string
  venue: string
  matchType: string
}

type Bird = "Vulture" | "Owl" | "Crow" | "Cock" | "Peacock"
type BirdState = "Rule" | "Eat" | "Walk" | "Sleep" | "Die"
type MoonPhase = "Waxing" | "Waning"
type Relationship = "Friend" | "Enemy" | "Neutral" | "Self"

// Bird determination from name vowels
const VOWEL_TO_BIRD_WAXING: Record<string, Bird> = {
  A: "Vulture",
  E: "Owl",
  I: "Peacock",
  O: "Cock",
  U: "Crow",
}

const VOWEL_TO_BIRD_WANING: Record<string, Bird> = {
  A: "Cock",
  E: "Vulture",
  I: "Crow",
  O: "Peacock",
  U: "Owl",
}

// Bird emojis
const BIRD_EMOJIS: Record<Bird, string> = {
  Vulture: "🦅",
  Owl: "🦉",
  Crow: "🐦‍⬛",
  Cock: "🐓",
  Peacock: "🦚",
}

// Bird relationships (friendly and enemy birds)
const BIRD_RELATIONSHIPS: Record<Bird, { friendly: Bird[]; enemy: Bird[] }> = {
  Vulture: {
    friendly: ["Peacock", "Owl"],
    enemy: ["Crow", "Cock"],
  },
  Owl: {
    friendly: ["Vulture", "Crow"],
    enemy: ["Peacock", "Cock"],
  },
  Crow: {
    friendly: ["Owl", "Cock"],
    enemy: ["Vulture", "Peacock"],
  },
  Cock: {
    friendly: ["Peacock", "Crow"],
    enemy: ["Vulture", "Owl"],
  },
  Peacock: {
    friendly: ["Vulture", "Cock"],
    enemy: ["Owl", "Crow"],
  },
}

// Time slots (2 hours 24 minutes each)
const TIME_SLOTS = [
  { start: "06:00", end: "08:24", period: 1 },
  { start: "08:24", end: "10:48", period: 2 },
  { start: "10:48", end: "13:12", period: 3 },
  { start: "13:12", end: "15:36", period: 4 },
  { start: "15:36", end: "18:00", period: 5 },
]

// Bird states for different days and moon phases (simplified version)
const BIRD_STATES: Record<string, Record<Bird, BirdState[]>> = {
  Waxing_Sunday: {
    Vulture: ["Eat", "Walk", "Rule", "Sleep", "Die"],
    Owl: ["Walk", "Rule", "Sleep", "Die", "Eat"],
    Crow: ["Rule", "Sleep", "Die", "Eat", "Walk"],
    Cock: ["Sleep", "Die", "Eat", "Walk", "Rule"],
    Peacock: ["Die", "Eat", "Walk", "Rule", "Sleep"],
  },
  Waxing_Monday: {
    Vulture: ["Die", "Eat", "Walk", "Rule", "Sleep"],
    Owl: ["Eat", "Walk", "Rule", "Sleep", "Die"],
    Crow: ["Walk", "Rule", "Sleep", "Die", "Eat"],
    Cock: ["Rule", "Sleep", "Die", "Eat", "Walk"],
    Peacock: ["Sleep", "Die", "Eat", "Walk", "Rule"],
  },
  Waxing_Tuesday: {
    Vulture: ["Eat", "Walk", "Rule", "Sleep", "Die"],
    Owl: ["Walk", "Rule", "Sleep", "Die", "Eat"],
    Crow: ["Rule", "Sleep", "Die", "Eat", "Walk"],
    Cock: ["Sleep", "Die", "Eat", "Walk", "Rule"],
    Peacock: ["Die", "Eat", "Walk", "Rule", "Sleep"],
  },
  Waxing_Wednesday: {
    Vulture: ["Die", "Eat", "Walk", "Rule", "Sleep"],
    Owl: ["Eat", "Walk", "Rule", "Sleep", "Die"],
    Crow: ["Walk", "Rule", "Sleep", "Die", "Eat"],
    Cock: ["Rule", "Sleep", "Die", "Eat", "Walk"],
    Peacock: ["Sleep", "Die", "Eat", "Walk", "Rule"],
  },
  Waxing_Thursday: {
    Vulture: ["Sleep", "Die", "Eat", "Walk", "Rule"],
    Owl: ["Die", "Eat", "Walk", "Rule", "Sleep"],
    Crow: ["Eat", "Walk", "Rule", "Sleep", "Die"],
    Cock: ["Walk", "Rule", "Sleep", "Die", "Eat"],
    Peacock: ["Rule", "Sleep", "Die", "Eat", "Walk"],
  },
  Waxing_Friday: {
    Vulture: ["Rule", "Sleep", "Die", "Eat", "Walk"],
    Owl: ["Sleep", "Die", "Eat", "Walk", "Rule"],
    Crow: ["Die", "Eat", "Walk", "Rule", "Sleep"],
    Cock: ["Eat", "Walk", "Rule", "Sleep", "Die"],
    Peacock: ["Walk", "Rule", "Sleep", "Die", "Eat"],
  },
  Waxing_Saturday: {
    Vulture: ["Walk", "Rule", "Sleep", "Die", "Eat"],
    Owl: ["Rule", "Sleep", "Die", "Eat", "Walk"],
    Crow: ["Sleep", "Die", "Eat", "Walk", "Rule"],
    Cock: ["Die", "Eat", "Walk", "Rule", "Sleep"],
    Peacock: ["Eat", "Walk", "Rule", "Sleep", "Die"],
  },
  // Waning moon patterns (different from waxing)
  Waning_Sunday: {
    Vulture: ["Walk", "Eat", "Die", "Sleep", "Rule"],
    Owl: ["Die", "Sleep", "Rule", "Walk", "Eat"],
    Crow: ["Rule", "Walk", "Eat", "Die", "Sleep"],
    Cock: ["Eat", "Die", "Sleep", "Rule", "Walk"],
    Peacock: ["Sleep", "Rule", "Walk", "Eat", "Die"],
  },
  Waning_Monday: {
    Vulture: ["Sleep", "Rule", "Walk", "Eat", "Die"],
    Owl: ["Walk", "Eat", "Die", "Sleep", "Rule"],
    Crow: ["Die", "Sleep", "Rule", "Walk", "Eat"],
    Cock: ["Rule", "Walk", "Eat", "Die", "Sleep"],
    Peacock: ["Eat", "Die", "Sleep", "Rule", "Walk"],
  },
  Waning_Tuesday: {
    Vulture: ["Walk", "Eat", "Die", "Sleep", "Rule"],
    Owl: ["Die", "Sleep", "Rule", "Walk", "Eat"],
    Crow: ["Rule", "Walk", "Eat", "Die", "Sleep"],
    Cock: ["Eat", "Die", "Sleep", "Rule", "Walk"],
    Peacock: ["Sleep", "Rule", "Walk", "Eat", "Die"],
  },
  Waning_Wednesday: {
    Vulture: ["Die", "Sleep", "Rule", "Walk", "Eat"],
    Owl: ["Rule", "Walk", "Eat", "Die", "Sleep"],
    Crow: ["Eat", "Die", "Sleep", "Rule", "Walk"],
    Cock: ["Sleep", "Rule", "Walk", "Eat", "Die"],
    Peacock: ["Walk", "Eat", "Die", "Sleep", "Rule"],
  },
  Waning_Thursday: {
    Vulture: ["Rule", "Walk", "Eat", "Die", "Sleep"],
    Owl: ["Eat", "Die", "Sleep", "Rule", "Walk"],
    Crow: ["Sleep", "Rule", "Walk", "Eat", "Die"],
    Cock: ["Walk", "Eat", "Die", "Sleep", "Rule"],
    Peacock: ["Die", "Sleep", "Rule", "Walk", "Eat"],
  },
  Waning_Friday: {
    Vulture: ["Eat", "Die", "Sleep", "Rule", "Walk"],
    Owl: ["Sleep", "Rule", "Walk", "Eat", "Die"],
    Crow: ["Walk", "Eat", "Die", "Sleep", "Rule"],
    Cock: ["Die", "Sleep", "Rule", "Walk", "Eat"],
    Peacock: ["Rule", "Walk", "Eat", "Die", "Sleep"],
  },
  Waning_Saturday: {
    Vulture: ["Sleep", "Rule", "Walk", "Eat", "Die"],
    Owl: ["Walk", "Eat", "Die", "Sleep", "Rule"],
    Crow: ["Die", "Sleep", "Rule", "Walk", "Eat"],
    Cock: ["Rule", "Walk", "Eat", "Die", "Sleep"],
    Peacock: ["Eat", "Die", "Sleep", "Rule", "Walk"],
  },
}

// Get first vowel from name
function getFirstVowel(name: string): string {
  const vowels = ["A", "E", "I", "O", "U"]
  const upperName = name.toUpperCase()

  for (const char of upperName) {
    if (vowels.includes(char)) {
      return char
    }
  }
  return "A" // Default fallback
}

// Determine bird from captain name and moon phase
function getBirdFromName(name: string, moonPhase: MoonPhase): Bird {
  if (!name || name.trim() === "") {
    return "Vulture" // Default fallback
  }

  const firstVowel = getFirstVowel(name)

  if (moonPhase === "Waxing") {
    return VOWEL_TO_BIRD_WAXING[firstVowel]
  } else {
    return VOWEL_TO_BIRD_WANING[firstVowel]
  }
}

// Determine bird from team name and moon phase
function getBirdFromTeamName(teamName: string, moonPhase: MoonPhase): Bird {
  if (!teamName || teamName.trim() === "") {
    return "Vulture" // Default fallback
  }

  const firstVowel = getFirstVowel(teamName)

  if (moonPhase === "Waxing") {
    return VOWEL_TO_BIRD_WAXING[firstVowel]
  } else {
    return VOWEL_TO_BIRD_WANING[firstVowel]
  }
}

// Calculate moon phase (simplified - in reality would use astronomical calculations)
function getMoonPhase(date: Date): MoonPhase {
  // Simplified calculation based on date
  const day = date.getDate()
  return day <= 15 ? "Waxing" : "Waning"
}

// Get day of week name
function getDayOfWeek(date: Date): string {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  return days[date.getDay()]
}

// Get bird state for specific time period
function getBirdStateForPeriod(bird: Bird, dayOfWeek: string, moonPhase: MoonPhase, period: number): BirdState {
  const key = `${moonPhase}_${dayOfWeek}`
  const states = BIRD_STATES[key]?.[bird]

  if (!states || period < 1 || period > 5) {
    return "Sleep" // Default fallback
  }

  return states[period - 1]
}

// Calculate strength based on bird state
function calculateStrength(state: BirdState): number {
  const strengthMap: Record<BirdState, number> = {
    Rule: 5,
    Walk: 4,
    Eat: 3,
    Sleep: 2,
    Die: 1,
  }
  return strengthMap[state]
}

// Convert time string to minutes
function timeToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(":").map(Number)
  return hours * 60 + minutes
}

// Find which time periods overlap with match duration
function getMatchTimePeriods(startTime: string, endTime: string): number[] {
  const startMinutes = timeToMinutes(startTime)
  const endMinutes = timeToMinutes(endTime)
  const periods: number[] = []

  TIME_SLOTS.forEach((slot, index) => {
    const slotStart = timeToMinutes(slot.start)
    const slotEnd = timeToMinutes(slot.end)

    // Check if match time overlaps with this slot
    if (startMinutes < slotEnd && endMinutes > slotStart) {
      periods.push(index + 1)
    }
  })

  return periods.length > 0 ? periods : [3] // Default to period 3 if no overlap
}

// Get relationship between two birds
function getBirdRelationship(bird1: Bird, bird2: Bird): Relationship {
  if (bird1 === bird2) return "Self"
  if (BIRD_RELATIONSHIPS[bird1].friendly.includes(bird2)) return "Friend"
  if (BIRD_RELATIONSHIPS[bird1].enemy.includes(bird2)) return "Enemy"
  return "Neutral"
}

// Calculate player strength based on bird and current state
function calculatePlayerStrength(bird: Bird, dayOfWeek: string, moonPhase: MoonPhase): number {
  // Get current period (simplified - in reality would use current time)
  const currentPeriod = 3 // Default to middle of day
  const state = getBirdStateForPeriod(bird, dayOfWeek, moonPhase, currentPeriod)
  return calculateStrength(state)
}

// Calculate toss prediction based on specific time
function calculateEnhancedTossPrediction(
  team1Name: string,
  team1Captain: string,
  team1CaptainBird: Bird,
  team1TeamBird: Bird,
  team2Name: string,
  team2Captain: string,
  team2CaptainBird: Bird,
  team2TeamBird: Bird,
  tossStartTime: string,
  tossEndTime: string,
  dayOfWeek: string,
  moonPhase: MoonPhase,
): {
  tossWinner: string
  team1TossStrength: number
  team2TossStrength: number
  tossConfidence: string
  explanation: string
  detailedAnalysis: any
} {
  // Convert toss times to periods
  const tossStartMinutes = timeToMinutes(tossStartTime)
  const tossEndMinutes = timeToMinutes(tossEndTime)

  // Find all periods that overlap with toss duration
  const tossPeriods: number[] = []
  TIME_SLOTS.forEach((slot, index) => {
    const slotStart = timeToMinutes(slot.start)
    const slotEnd = timeToMinutes(slot.end)
    if (tossStartMinutes < slotEnd && tossEndMinutes > slotStart) {
      tossPeriods.push(index + 1)
    }
  })

  // If no overlap found, use the period closest to toss start time
  if (tossPeriods.length === 0) {
    let closestPeriod = 3 // default
    let minDiff = Number.POSITIVE_INFINITY
    TIME_SLOTS.forEach((slot, index) => {
      const slotStart = timeToMinutes(slot.start)
      const diff = Math.abs(tossStartMinutes - slotStart)
      if (diff < minDiff) {
        minDiff = diff
        closestPeriod = index + 1
      }
    })
    tossPeriods.push(closestPeriod)
  }

  // Calculate strength for each team across all toss periods
  let team1TotalStrength = 0
  let team2TotalStrength = 0

  const periodAnalysis = tossPeriods.map((period) => {
    // Captain bird states
    const team1CaptainState = getBirdStateForPeriod(team1CaptainBird, dayOfWeek, moonPhase, period)
    const team2CaptainState = getBirdStateForPeriod(team2CaptainBird, dayOfWeek, moonPhase, period)

    // Team bird states
    const team1TeamState = getBirdStateForPeriod(team1TeamBird, dayOfWeek, moonPhase, period)
    const team2TeamState = getBirdStateForPeriod(team2TeamBird, dayOfWeek, moonPhase, period)

    // Calculate strengths (captain has 70% weight, team has 30% weight)
    const team1CaptainStrength = calculateStrength(team1CaptainState)
    const team1TeamStrength = calculateStrength(team1TeamState)
    const team1PeriodStrength = team1CaptainStrength * 0.7 + team1TeamStrength * 0.3

    const team2CaptainStrength = calculateStrength(team2CaptainState)
    const team2TeamStrength = calculateStrength(team2TeamState)
    const team2PeriodStrength = team2CaptainStrength * 0.7 + team2TeamStrength * 0.3

    team1TotalStrength += team1PeriodStrength
    team2TotalStrength += team2PeriodStrength

    return {
      period,
      team1: {
        captainState: team1CaptainState,
        captainStrength: team1CaptainStrength,
        teamState: team1TeamState,
        teamStrength: team1TeamStrength,
        combinedStrength: team1PeriodStrength,
      },
      team2: {
        captainState: team2CaptainState,
        captainStrength: team2CaptainStrength,
        teamState: team2TeamState,
        teamStrength: team2TeamStrength,
        combinedStrength: team2PeriodStrength,
      },
    }
  })

  // Calculate average strengths
  const team1AvgStrength = team1TotalStrength / tossPeriods.length
  const team2AvgStrength = team2TotalStrength / tossPeriods.length

  // Additional factors for toss prediction

  // Name numerology factor (sum of vowels)
  const team1NameScore = calculateNameScore(team1Name) + calculateNameScore(team1Captain)
  const team2NameScore = calculateNameScore(team2Name) + calculateNameScore(team2Captain)

  // Moon phase influence on birds
  const team1MoonBonus = getMoonPhaseBonus(team1CaptainBird, team1TeamBird, moonPhase)
  const team2MoonBonus = getMoonPhaseBonus(team2CaptainBird, team2TeamBird, moonPhase)

  // Day of week influence
  const team1DayBonus = getDayOfWeekBonus(team1CaptainBird, team1TeamBird, dayOfWeek)
  const team2DayBonus = getDayOfWeekBonus(team2CaptainBird, team2TeamBird, dayOfWeek)

  // Calculate final toss scores
  const team1FinalScore = team1AvgStrength + team1NameScore * 0.1 + team1MoonBonus + team1DayBonus
  const team2FinalScore = team2AvgStrength + team2NameScore * 0.1 + team2MoonBonus + team2DayBonus

  // Determine toss winner
  const tossWinner = team1FinalScore > team2FinalScore ? team1Captain : team2Captain
  const winningTeam = team1FinalScore > team2FinalScore ? team1Name : team2Name

  // Calculate confidence
  const scoreDiff = Math.abs(team1FinalScore - team2FinalScore)
  let tossConfidence = "Low"
  if (scoreDiff >= 2.0) {
    tossConfidence = "Very High"
  } else if (scoreDiff >= 1.5) {
    tossConfidence = "High"
  } else if (scoreDiff >= 1.0) {
    tossConfidence = "Medium"
  } else if (scoreDiff >= 0.5) {
    tossConfidence = "Medium-Low"
  }

  const explanation = `Toss analysis from ${tossStartTime} to ${tossEndTime} covering ${tossPeriods.length} period(s). ${team1Captain} (${team1CaptainBird}) + ${team1Name} (${team1TeamBird}) combined strength: ${team1FinalScore.toFixed(2)}. ${team2Captain} (${team2CaptainBird}) + ${team2Name} (${team2TeamBird}) combined strength: ${team2FinalScore.toFixed(2)}. ${tossWinner} from ${winningTeam} is predicted to win the toss.`

  return {
    tossWinner,
    team1TossStrength: Math.round(team1FinalScore),
    team2TossStrength: Math.round(team2FinalScore),
    tossConfidence,
    explanation,
    detailedAnalysis: {
      tossPeriods,
      periodAnalysis,
      team1FinalScore,
      team2FinalScore,
      team1NameScore,
      team2NameScore,
      team1MoonBonus,
      team2MoonBonus,
      team1DayBonus,
      team2DayBonus,
      winningTeam,
    },
  }
}

// Calculate name score based on vowels
function calculateNameScore(name: string): number {
  if (!name) return 0
  const vowelValues: Record<string, number> = { A: 1, E: 5, I: 9, O: 6, U: 3 }
  let score = 0
  for (const char of name.toUpperCase()) {
    if (vowelValues[char]) {
      score += vowelValues[char]
    }
  }
  return score / 10 // Normalize
}

// Get moon phase bonus for birds
function getMoonPhaseBonus(captainBird: Bird, teamBird: Bird, moonPhase: MoonPhase): number {
  const waxingFavoredBirds: Bird[] = ["Peacock", "Cock", "Vulture"]
  const waningFavoredBirds: Bird[] = ["Owl", "Crow"]

  let bonus = 0

  if (moonPhase === "Waxing") {
    if (waxingFavoredBirds.includes(captainBird)) bonus += 0.3
    if (waxingFavoredBirds.includes(teamBird)) bonus += 0.2
  } else {
    if (waningFavoredBirds.includes(captainBird)) bonus += 0.3
    if (waningFavoredBirds.includes(teamBird)) bonus += 0.2
  }

  return bonus
}

// Get day of week bonus for birds
function getDayOfWeekBonus(captainBird: Bird, teamBird: Bird, dayOfWeek: string): number {
  const dayBirdMap: Record<string, Bird[]> = {
    Sunday: ["Vulture", "Peacock"],
    Monday: ["Owl", "Crow"],
    Tuesday: ["Cock", "Vulture"],
    Wednesday: ["Peacock", "Owl"],
    Thursday: ["Crow", "Cock"],
    Friday: ["Vulture", "Peacock"],
    Saturday: ["Owl", "Crow"],
  }

  let bonus = 0
  const favoredBirds = dayBirdMap[dayOfWeek] || []

  if (favoredBirds.includes(captainBird)) bonus += 0.2
  if (favoredBirds.includes(teamBird)) bonus += 0.1

  return bonus
}

// Analyze players and their birds
function analyzeTeamPlayers(players: string[], moonPhase: MoonPhase, dayOfWeek: string) {
  const playerAnalysis = players.map((player) => {
    if (!player || player.trim() === "") {
      return {
        name: "",
        bird: "Vulture" as Bird,
        birdEmoji: BIRD_EMOJIS["Vulture"],
        strength: 3,
      }
    }

    const bird = getBirdFromName(player, moonPhase)
    return {
      name: player,
      bird,
      birdEmoji: BIRD_EMOJIS[bird],
      strength: calculatePlayerStrength(bird, dayOfWeek, moonPhase),
    }
  })

  // Calculate bird distribution
  const birdDistribution: Record<Bird, number> = {
    Vulture: 0,
    Owl: 0,
    Crow: 0,
    Cock: 0,
    Peacock: 0,
  }

  playerAnalysis.forEach((player) => {
    if (player.bird) {
      birdDistribution[player.bird]++
    }
  })

  // Calculate overall team strength based on players
  const totalStrength = playerAnalysis.reduce((sum, player) => sum + player.strength, 0)
  const playersStrength = Math.min(Math.round(totalStrength / Math.max(playerAnalysis.length, 1)), 5)

  return {
    playerAnalysis,
    birdDistribution,
    playersStrength,
  }
}

// Main prediction function
export function calculatePanchaPakshiPrediction(input: MatchInput & { tossStartTime?: string; tossEndTime?: string }) {
  const moonPhase = getMoonPhase(input.matchDate)
  const dayOfWeek = getDayOfWeek(input.matchDate)

  // Determine birds for both teams from captain names
  const team1CaptainBird = getBirdFromName(input.team1Captain, moonPhase)
  const team2CaptainBird = getBirdFromName(input.team2Captain, moonPhase)

  // Determine birds for both teams from team names
  const team1TeamBird = getBirdFromTeamName(input.team1Name, moonPhase)
  const team2TeamBird = getBirdFromTeamName(input.team2Name, moonPhase)

  // Use captain bird as primary, team bird as secondary influence
  const team1Bird = team1CaptainBird
  const team2Bird = team2CaptainBird

  // Determine venue bird
  const venueBird = getBirdFromName(input.venue, moonPhase)

  // Calculate enhanced toss prediction if both toss times are provided
  let tossPrediction = null
  if (input.tossStartTime && input.tossEndTime) {
    tossPrediction = calculateEnhancedTossPrediction(
      input.team1Name,
      input.team1Captain,
      team1CaptainBird,
      team1TeamBird,
      input.team2Name,
      input.team2Captain,
      team2CaptainBird,
      team2TeamBird,
      input.tossStartTime,
      input.tossEndTime,
      dayOfWeek,
      moonPhase,
    )
  }

  // Analyze bird relationships
  const team1ToTeam2 = getBirdRelationship(team1Bird, team2Bird)
  const team2ToTeam1 = getBirdRelationship(team2Bird, team1Bird)
  const team1ToVenue = getBirdRelationship(team1Bird, venueBird)
  const team2ToVenue = getBirdRelationship(team2Bird, venueBird)

  // Team name bird relationships (secondary influence)
  const team1TeamToVenue = getBirdRelationship(team1TeamBird, venueBird)
  const team2TeamToVenue = getBirdRelationship(team2TeamBird, venueBird)

  // Determine which team the venue favors
  let venueFavors = "Neither team"
  const team1VenueScore =
    (team1ToVenue === "Friend" ? 2 : team1ToVenue === "Enemy" ? -2 : 0) +
    (team1TeamToVenue === "Friend" ? 1 : team1TeamToVenue === "Enemy" ? -1 : 0)
  const team2VenueScore =
    (team2ToVenue === "Friend" ? 2 : team2ToVenue === "Enemy" ? -2 : 0) +
    (team2TeamToVenue === "Friend" ? 1 : team2TeamToVenue === "Enemy" ? -1 : 0)

  if (team1VenueScore > team2VenueScore) {
    venueFavors = input.team1Name
  } else if (team2VenueScore > team1VenueScore) {
    venueFavors = input.team2Name
  }

  // Get match time periods
  const matchPeriods = getMatchTimePeriods(input.startTime, input.endTime)

  // Analyze each time period
  const timeAnalysis = TIME_SLOTS.map((slot, index) => {
    const period = index + 1
    const team1State = getBirdStateForPeriod(team1Bird, dayOfWeek, moonPhase, period)
    const team2State = getBirdStateForPeriod(team2Bird, dayOfWeek, moonPhase, period)

    return {
      period,
      timeSlot: `${slot.start} - ${slot.end}`,
      team1State,
      team2State,
      team1Strength: calculateStrength(team1State),
      team2Strength: calculateStrength(team2State),
      isMatchTime: matchPeriods.includes(period),
    }
  })

  // Calculate overall strength during match periods
  const matchTimeAnalysis = timeAnalysis.filter((slot) => slot.isMatchTime)
  const team1TotalStrength = matchTimeAnalysis.reduce((sum, slot) => sum + slot.team1Strength, 0)
  const team2TotalStrength = matchTimeAnalysis.reduce((sum, slot) => sum + slot.team2Strength, 0)

  // Analyze players
  const team1Players = input.team1Players || []
  const team2Players = input.team2Players || []

  const team1PlayerAnalysis = analyzeTeamPlayers(team1Players, moonPhase, dayOfWeek)
  const team2PlayerAnalysis = analyzeTeamPlayers(team2Players, moonPhase, dayOfWeek)

  // Calculate relationship bonus/penalty
  const relationshipFactor1 = team1ToTeam2 === "Friend" ? 1 : team1ToTeam2 === "Enemy" ? -1 : 0
  const relationshipFactor2 = team2ToTeam1 === "Friend" ? 1 : team2ToTeam1 === "Enemy" ? -1 : 0

  const venueFactor1 = team1VenueScore
  const venueFactor2 = team2VenueScore

  // Calculate final scores with all factors
  const team1FinalScore =
    team1TotalStrength + relationshipFactor1 * 2 + venueFactor1 * 2 + team1PlayerAnalysis.playersStrength

  const team2FinalScore =
    team2TotalStrength + relationshipFactor2 * 2 + venueFactor2 * 2 + team2PlayerAnalysis.playersStrength

  // Determine winner
  const winner = team1FinalScore > team2FinalScore ? input.team1Name : input.team2Name

  // Calculate win confidence
  const scoreDifference = Math.abs(team1FinalScore - team2FinalScore)
  let winConfidence = "Low"
  if (scoreDifference > 10) {
    winConfidence = "Very High"
  } else if (scoreDifference > 7) {
    winConfidence = "High"
  } else if (scoreDifference > 4) {
    winConfidence = "Medium"
  }

  // Get current states (using first match period)
  const currentPeriod = matchPeriods[0] || 3
  const team1CurrentState = getBirdStateForPeriod(team1Bird, dayOfWeek, moonPhase, currentPeriod)
  const team2CurrentState = getBirdStateForPeriod(team2Bird, dayOfWeek, moonPhase, currentPeriod)

  // Calculate overall favor
  const strengthDifference = Math.abs(team1TotalStrength - team2TotalStrength)
  const overallFavor = strengthDifference > 5 ? "High" : strengthDifference > 2 ? "Medium" : "Low"

  // Bird relationships for visualization
  const birdRelationships = {
    team1ToTeam2,
    team2ToTeam1,
    team1ToVenue,
    team2ToVenue,
  }

  return {
    winner,
    winConfidence,
    moonPhase,
    dayOfWeek,
    overallFavor,
    venue: input.venue,
    venueBird,
    venueBirdEmoji: BIRD_EMOJIS[venueBird],
    venueFavors,
    birdRelationships,
    tossPrediction,
    team1: {
      name: input.team1Name,
      captain: input.team1Captain,
      bird: team1Bird,
      teamBird: team1TeamBird,
      birdEmoji: BIRD_EMOJIS[team1Bird],
      teamBirdEmoji: BIRD_EMOJIS[team1TeamBird],
      currentState: team1CurrentState,
      strength: Math.min(Math.round(team1TotalStrength / matchTimeAnalysis.length), 5),
      ...team1PlayerAnalysis,
    },
    team2: {
      name: input.team2Name,
      captain: input.team2Captain,
      bird: team2Bird,
      teamBird: team2TeamBird,
      birdEmoji: BIRD_EMOJIS[team2Bird],
      teamBirdEmoji: BIRD_EMOJIS[team2TeamBird],
      currentState: team2CurrentState,
      strength: Math.min(Math.round(team2TotalStrength / matchTimeAnalysis.length), 5),
      ...team2PlayerAnalysis,
    },
    timeAnalysis,
    explanation: {
      birdMethod: `Captain birds: ${input.team1Captain} (${getFirstVowel(input.team1Captain)}) → ${team1Bird}, ${input.team2Captain} (${getFirstVowel(input.team2Captain)}) → ${team2Bird}. Team birds: ${input.team1Name} (${getFirstVowel(input.team1Name)}) → ${team1TeamBird}, ${input.team2Name} (${getFirstVowel(input.team2Name)}) → ${team2TeamBird}. Moon phase (${moonPhase}) affects bird assignments.`,
      venueAnalysis: `The venue ${input.venue} is associated with the ${venueBird} bird. Captain birds: ${team1ToVenue === "Friend" ? "favors" : team1ToVenue === "Enemy" ? "opposes" : "is neutral to"} ${input.team1Name} and ${team2ToVenue === "Friend" ? "favors" : team2ToVenue === "Enemy" ? "opposes" : "is neutral to"} ${input.team2Name}. Team name birds provide additional influence.`,
      timeAnalysis: `Match spans ${matchPeriods.length} time period(s). Each 2hr 24min period has different bird states. Rule and Walk states are most powerful, while Sleep and Die are weakest.`,
      playerAnalysis: `${input.team1Name} has ${team1PlayerAnalysis.playerAnalysis.filter((p) => p.name).length} players analyzed with a combined strength of ${team1PlayerAnalysis.playersStrength}/5. ${input.team2Name} has ${team2PlayerAnalysis.playerAnalysis.filter((p) => p.name).length} players analyzed with a combined strength of ${team2PlayerAnalysis.playersStrength}/5.`,
      birdRelationships: `${team1Bird} (${input.team1Name} captain) is ${team1ToTeam2.toLowerCase()} to ${team2Bird} (${input.team2Name} captain). ${team2Bird} (${input.team2Name} captain) is ${team2ToTeam1.toLowerCase()} to ${team1Bird} (${input.team1Name} captain). The venue bird (${venueBird}) relationship affects the match outcome.`,
      finalPrediction: `${winner} is predicted to win with ${winConfidence.toLowerCase()} confidence. Final scores: ${input.team1Name} (${team1FinalScore.toFixed(1)}), ${input.team2Name} (${team2FinalScore.toFixed(1)}). This considers time periods, bird relationships, venue influence, team name birds, and player strengths.`,
      tossPrediction: tossPrediction
        ? `Enhanced toss prediction: ${tossPrediction.explanation}`
        : "No toss times provided for toss prediction.",
    },
  }
}
