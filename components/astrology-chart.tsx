"use client"

import { useEffect, useRef } from "react"

interface AstrologyChartProps {
  houses: Record<number, any>
}

export default function AstrologyChart({ houses }: AstrologyChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const size = 400
    canvas.width = size
    canvas.height = size
    const centerX = size / 2
    const centerY = size / 2
    const outerRadius = size * 0.45
    const innerRadius = size * 0.15

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    // Draw outer circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, outerRadius, 0, 2 * Math.PI)
    ctx.strokeStyle = "#9333ea"
    ctx.lineWidth = 3
    ctx.stroke()

    // Draw inner circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI)
    ctx.strokeStyle = "#9333ea"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw house divisions (12 houses)
    for (let i = 0; i < 12; i++) {
      const angle = (i * 30 * Math.PI) / 180 - Math.PI / 2 // Start from top (12 o'clock)

      ctx.beginPath()
      ctx.moveTo(centerX + innerRadius * Math.cos(angle), centerY + innerRadius * Math.sin(angle))
      ctx.lineTo(centerX + outerRadius * Math.cos(angle), centerY + outerRadius * Math.sin(angle))
      ctx.strokeStyle = "#9333ea"
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // Draw main axes (Ascendant-Descendant and MC-IC)
    // Ascendant-Descendant (horizontal line)
    ctx.beginPath()
    ctx.moveTo(centerX - outerRadius, centerY)
    ctx.lineTo(centerX + outerRadius, centerY)
    ctx.strokeStyle = "#dc2626" // Red for main axis
    ctx.lineWidth = 3
    ctx.stroke()

    // MC-IC (vertical line)
    ctx.beginPath()
    ctx.moveTo(centerX, centerY - outerRadius)
    ctx.lineTo(centerX, centerY + outerRadius)
    ctx.strokeStyle = "#dc2626" // Red for main axis
    ctx.lineWidth = 3
    ctx.stroke()

    // House positions (starting from 1st house on the left - Ascendant)
    const housePositions = [
      { angle: 180, label: "1st\nASC" }, // Ascendant (left)
      { angle: 150, label: "2nd" },
      { angle: 120, label: "3rd" },
      { angle: 90, label: "4th\nIC" }, // IC (bottom)
      { angle: 60, label: "5th" },
      { angle: 30, label: "6th" },
      { angle: 0, label: "7th\nDSC" }, // Descendant (right)
      { angle: 330, label: "8th" },
      { angle: 300, label: "9th" },
      { angle: 270, label: "10th\nMC" }, // MC (top)
      { angle: 240, label: "11th" },
      { angle: 210, label: "12th" },
    ]

    // Draw house numbers and labels
    housePositions.forEach((house, index) => {
      const angle = (house.angle * Math.PI) / 180
      const labelRadius = outerRadius + 25
      const textX = centerX + labelRadius * Math.cos(angle)
      const textY = centerY + labelRadius * Math.sin(angle)

      ctx.font = "bold 12px Arial"
      ctx.fillStyle = "#9333ea"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      // Split multi-line labels
      const lines = house.label.split("\n")
      lines.forEach((line, lineIndex) => {
        ctx.fillText(line, textX, textY + (lineIndex - (lines.length - 1) / 2) * 14)
      })
    })

    // Draw zodiac signs in houses
    Object.entries(houses).forEach(([houseNum, houseData]) => {
      const house = Number.parseInt(houseNum)
      if (isNaN(house) || house < 1 || house > 12) return

      const houseIndex = house - 1
      const angle = (housePositions[houseIndex].angle * Math.PI) / 180
      const signRadius = (outerRadius + innerRadius) / 2

      // Draw zodiac sign
      const signX = centerX + signRadius * Math.cos(angle)
      const signY = centerY + signRadius * Math.sin(angle)

      ctx.font = "bold 11px Arial"
      ctx.fillStyle = "#1f2937"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(getZodiacSymbol(houseData.sign), signX, signY - 10)

      // Draw sign name
      ctx.font = "9px Arial"
      ctx.fillText(houseData.sign, signX, signY + 5)
    })

    // Draw planets in houses
    Object.entries(houses).forEach(([houseNum, houseData]) => {
      const house = Number.parseInt(houseNum)
      if (isNaN(house) || house < 1 || house > 12) return

      const houseIndex = house - 1
      const angle = (housePositions[houseIndex].angle * Math.PI) / 180

      if (houseData.planets && Array.isArray(houseData.planets) && houseData.planets.length > 0) {
        houseData.planets.forEach((planet: string, index: number) => {
          const planetRadius = innerRadius + 20 + index * 15
          const planetX = centerX + planetRadius * Math.cos(angle)
          const planetY = centerY + planetRadius * Math.sin(angle)

          // Draw planet symbol
          ctx.font = "14px Arial"
          ctx.fillStyle = "#dc2626"
          ctx.textAlign = "center"
          ctx.textBaseline = "middle"
          ctx.fillText(getPlanetSymbol(planet), planetX, planetY)
        })
      }
    })

    // Highlight Ascendant and Descendant
    // Ascendant (1st house) - Left side
    ctx.beginPath()
    ctx.arc(centerX - outerRadius, centerY, 8, 0, 2 * Math.PI)
    ctx.fillStyle = "#dc2626"
    ctx.fill()
    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 2
    ctx.stroke()

    // Descendant (7th house) - Right side
    ctx.beginPath()
    ctx.arc(centerX + outerRadius, centerY, 8, 0, 2 * Math.PI)
    ctx.fillStyle = "#dc2626"
    ctx.fill()
    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 2
    ctx.stroke()

    // Add labels for Ascendant and Descendant
    ctx.font = "bold 14px Arial"
    ctx.fillStyle = "#dc2626"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    // Ascendant label
    ctx.fillText("ASC", centerX - outerRadius - 30, centerY)

    // Descendant label
    ctx.fillText("DSC", centerX + outerRadius + 30, centerY)

    // MC and IC labels
    ctx.fillText("MC", centerX, centerY - outerRadius - 30)
    ctx.fillText("IC", centerX, centerY + outerRadius + 30)
  }, [houses])

  // Helper function to get zodiac symbols
  function getZodiacSymbol(sign: string): string {
    const symbols: Record<string, string> = {
      Aries: "♈",
      Taurus: "♉",
      Gemini: "♊",
      Cancer: "♋",
      Leo: "♌",
      Virgo: "♍",
      Libra: "♎",
      Scorpio: "♏",
      Sagittarius: "♐",
      Capricorn: "♑",
      Aquarius: "♒",
      Pisces: "♓",
    }
    return symbols[sign] || sign.charAt(0)
  }

  // Helper function to get planet symbols
  function getPlanetSymbol(planet: string): string {
    const symbols: Record<string, string> = {
      Sun: "☉",
      Moon: "☽",
      Mercury: "☿",
      Venus: "♀",
      Mars: "♂",
      Jupiter: "♃",
      Saturn: "♄",
      Rahu: "☊",
      Ketu: "☋",
      Uranus: "♅",
      Neptune: "♆",
      Pluto: "♇",
    }
    return symbols[planet] || planet.charAt(0)
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <canvas ref={canvasRef} width={400} height={400} className="max-w-full border rounded-lg" />

      {/* Chart Legend */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl text-sm">
        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Chart Information</h4>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span>Ascendant (ASC) - Rising Sign: {houses[1]?.sign}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span>Descendant (DSC) - 7th House: {houses[7]?.sign}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span>Midheaven (MC) - 10th House: {houses[10]?.sign}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span>IC - 4th House: {houses[4]?.sign}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Planet Positions</h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {Object.entries(houses).map(([houseNum, houseData]) => {
              if (!houseData.planets || houseData.planets.length === 0) return null
              return (
                <div key={houseNum} className="text-xs">
                  <span className="font-medium">House {houseNum}:</span> {houseData.planets.join(", ")}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* House Meanings */}
      <div className="w-full max-w-4xl">
        <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">House Meanings in Cricket Astrology</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
          <div className="p-2 border rounded">
            <span className="font-medium">1st House (ASC):</span> Self, team identity, overall strength
          </div>
          <div className="p-2 border rounded">
            <span className="font-medium">6th House:</span> Competition, defeat to rival, obstacles
          </div>
          <div className="p-2 border rounded">
            <span className="font-medium">7th House (DSC):</span> Opponents, partnerships, open enemies
          </div>
          <div className="p-2 border rounded">
            <span className="font-medium">10th House (MC):</span> Success, reputation, achievement
          </div>
          <div className="p-2 border rounded">
            <span className="font-medium">11th House:</span> Gains, victory, fulfillment of desires
          </div>
          <div className="p-2 border rounded">
            <span className="font-medium">12th House:</span> Losses, hidden enemies, disappointments
          </div>
        </div>
      </div>
    </div>
  )
}
