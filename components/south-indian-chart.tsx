"use client"

import { useEffect, useRef } from "react"

interface SouthIndianChartProps {
  houses: Record<number, any>
}

export default function SouthIndianChart({ houses }: SouthIndianChartProps) {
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
    const padding = 20
    const chartSize = size - 2 * padding

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    // Draw outer border
    ctx.strokeStyle = "#9333ea"
    ctx.lineWidth = 3
    ctx.strokeRect(padding, padding, chartSize, chartSize)

    // Calculate cell dimensions
    const cellWidth = chartSize / 4
    const cellHeight = chartSize / 4

    // Draw grid lines
    ctx.lineWidth = 2
    for (let i = 1; i < 4; i++) {
      // Vertical lines
      ctx.beginPath()
      ctx.moveTo(padding + i * cellWidth, padding)
      ctx.lineTo(padding + i * cellWidth, padding + chartSize)
      ctx.stroke()

      // Horizontal lines
      ctx.beginPath()
      ctx.moveTo(padding, padding + i * cellHeight)
      ctx.lineTo(padding + chartSize, padding + i * cellHeight)
      ctx.stroke()
    }

    // Draw diagonal lines for triangular sections
    ctx.lineWidth = 1
    ctx.strokeStyle = "#9333ea"

    // Top-left diagonal
    ctx.beginPath()
    ctx.moveTo(padding, padding)
    ctx.lineTo(padding + cellWidth, padding + cellHeight)
    ctx.stroke()

    // Top-right diagonal
    ctx.beginPath()
    ctx.moveTo(padding + 3 * cellWidth, padding)
    ctx.lineTo(padding + 2 * cellWidth, padding + cellHeight)
    ctx.stroke()

    // Bottom-left diagonal
    ctx.beginPath()
    ctx.moveTo(padding, padding + 3 * cellHeight)
    ctx.lineTo(padding + cellWidth, padding + 2 * cellHeight)
    ctx.stroke()

    // Bottom-right diagonal
    ctx.beginPath()
    ctx.moveTo(padding + 3 * cellWidth, padding + 3 * cellHeight)
    ctx.lineTo(padding + 2 * cellWidth, padding + 2 * cellHeight)
    ctx.stroke()

    // South Indian chart house positions
    const housePositions = [
      // House 1 (Ascendant) - Top-left triangle
      { x: padding + cellWidth * 0.3, y: padding + cellHeight * 0.3, house: 1 },
      // House 2 - Top row, left cell
      { x: padding + cellWidth * 0.5, y: padding + cellHeight * 0.5, house: 2 },
      // House 3 - Top row, middle-left cell
      { x: padding + cellWidth * 1.5, y: padding + cellHeight * 0.5, house: 3 },
      // House 4 - Top row, middle-right cell
      { x: padding + cellWidth * 2.5, y: padding + cellHeight * 0.5, house: 4 },
      // House 5 - Top-right triangle
      { x: padding + cellWidth * 3.7, y: padding + cellHeight * 0.3, house: 5 },
      // House 6 - Right column, top cell
      { x: padding + cellWidth * 3.5, y: padding + cellHeight * 1.5, house: 6 },
      // House 7 - Right column, bottom cell
      { x: padding + cellWidth * 3.5, y: padding + cellHeight * 2.5, house: 7 },
      // House 8 - Bottom-right triangle
      { x: padding + cellWidth * 3.7, y: padding + cellHeight * 3.7, house: 8 },
      // House 9 - Bottom row, right cell
      { x: padding + cellWidth * 2.5, y: padding + cellHeight * 3.5, house: 9 },
      // House 10 - Bottom row, middle-right cell
      { x: padding + cellWidth * 1.5, y: padding + cellHeight * 3.5, house: 10 },
      // House 11 - Bottom row, middle-left cell
      { x: padding + cellWidth * 0.5, y: padding + cellHeight * 3.5, house: 11 },
      // House 12 - Bottom-left triangle
      { x: padding + cellWidth * 0.3, y: padding + cellHeight * 3.7, house: 12 },
    ]

    // Draw house numbers and content
    housePositions.forEach((pos) => {
      const houseData = houses[pos.house]
      if (!houseData) return

      // Draw house number
      ctx.font = "bold 12px Arial"
      ctx.fillStyle = "#9333ea"
      ctx.textAlign = "center"
      ctx.textBaseline = "top"
      ctx.fillText(pos.house.toString(), pos.x, pos.y)

      // Draw zodiac sign
      ctx.font = "10px Arial"
      ctx.fillStyle = "#1f2937"
      ctx.textAlign = "center"
      ctx.textBaseline = "top"
      ctx.fillText(getZodiacSymbol(houseData.sign), pos.x, pos.y + 15)
      ctx.fillText(houseData.sign.substring(0, 3), pos.x, pos.y + 28)

      // Draw planets
      if (houseData.planets && houseData.planets.length > 0) {
        ctx.font = "12px Arial"
        ctx.fillStyle = "#dc2626"
        ctx.textAlign = "center"
        ctx.textBaseline = "top"

        houseData.planets.forEach((planet: string, index: number) => {
          const planetY = pos.y + 45 + index * 15
          ctx.fillText(getPlanetSymbol(planet), pos.x, planetY)
        })
      }

      // Highlight Ascendant
      if (pos.house === 1) {
        ctx.strokeStyle = "#dc2626"
        ctx.lineWidth = 3
        ctx.strokeRect(pos.x - 25, pos.y - 5, 50, 80)

        // Add ASC label
        ctx.font = "bold 10px Arial"
        ctx.fillStyle = "#dc2626"
        ctx.textAlign = "center"
        ctx.textBaseline = "bottom"
        ctx.fillText("ASC", pos.x, pos.y - 8)
      }

      // Highlight 7th house (Descendant)
      if (pos.house === 7) {
        ctx.strokeStyle = "#dc2626"
        ctx.lineWidth = 2
        ctx.strokeRect(pos.x - 25, pos.y - 5, 50, 80)

        // Add DSC label
        ctx.font = "bold 10px Arial"
        ctx.fillStyle = "#dc2626"
        ctx.textAlign = "center"
        ctx.textBaseline = "bottom"
        ctx.fillText("DSC", pos.x, pos.y - 8)
      }
    })

    // Add chart title
    ctx.font = "bold 16px Arial"
    ctx.fillStyle = "#9333ea"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    ctx.fillText("South Indian Chart", size / 2, 5)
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

      {/* Chart Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl text-sm">
        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Chart Details</h4>
          <div className="space-y-1">
            <div>
              <span className="font-medium">Ascendant (Lagna):</span> {houses[1]?.sign}
            </div>
            <div>
              <span className="font-medium">Moon Sign:</span> {getMoonSign()}
            </div>
            <div>
              <span className="font-medium">Chart Style:</span> South Indian
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Key Houses for Cricket</h4>
          <div className="space-y-1 text-xs">
            <div>
              <span className="font-medium">1st House:</span> Team strength - {houses[1]?.sign}
            </div>
            <div>
              <span className="font-medium">6th House:</span> Competition - {houses[6]?.sign}
            </div>
            <div>
              <span className="font-medium">11th House:</span> Victory - {houses[11]?.sign}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  function getMoonSign(): string {
    // Find which house contains the Moon
    for (const [houseNum, houseData] of Object.entries(houses)) {
      if (houseData.planets && houseData.planets.includes("Moon")) {
        return houseData.sign
      }
    }
    return "Not found"
  }
}
