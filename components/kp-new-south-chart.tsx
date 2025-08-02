"use client"

import { useEffect, useRef } from "react"

interface KPNewSouthChartProps {
  houses: Record<number, any>
}

export default function KPNewSouthChart({ houses }: KPNewSouthChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const size = 500
    canvas.width = size
    canvas.height = size
    const padding = 30
    const chartSize = size - 2 * padding

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    // Draw main border
    ctx.strokeStyle = "#7c3aed"
    ctx.lineWidth = 4
    ctx.strokeRect(padding, padding, chartSize, chartSize)

    // Calculate cell dimensions
    const cellWidth = chartSize / 4
    const cellHeight = chartSize / 4

    // Draw grid lines
    ctx.lineWidth = 2
    ctx.strokeStyle = "#7c3aed"

    // Vertical lines
    for (let i = 1; i < 4; i++) {
      ctx.beginPath()
      ctx.moveTo(padding + i * cellWidth, padding)
      ctx.lineTo(padding + i * cellWidth, padding + chartSize)
      ctx.stroke()
    }

    // Horizontal lines
    for (let i = 1; i < 4; i++) {
      ctx.beginPath()
      ctx.moveTo(padding, padding + i * cellHeight)
      ctx.lineTo(padding + chartSize, padding + i * cellHeight)
      ctx.stroke()
    }

    // Draw diagonal lines for corner triangles
    ctx.lineWidth = 2
    ctx.strokeStyle = "#7c3aed"

    // Top-left diagonal (House 1)
    ctx.beginPath()
    ctx.moveTo(padding, padding)
    ctx.lineTo(padding + cellWidth, padding + cellHeight)
    ctx.stroke()

    // Top-right diagonal (House 5)
    ctx.beginPath()
    ctx.moveTo(padding + 3 * cellWidth, padding)
    ctx.lineTo(padding + 2 * cellWidth, padding + cellHeight)
    ctx.stroke()

    // Bottom-left diagonal (House 12)
    ctx.beginPath()
    ctx.moveTo(padding, padding + 3 * cellHeight)
    ctx.lineTo(padding + cellWidth, padding + 2 * cellHeight)
    ctx.stroke()

    // Bottom-right diagonal (House 8)
    ctx.beginPath()
    ctx.moveTo(padding + 3 * cellWidth, padding + 3 * cellHeight)
    ctx.lineTo(padding + 2 * cellWidth, padding + 2 * cellHeight)
    ctx.stroke()

    // South Indian house positions with enhanced layout
    const housePositions = [
      // House 1 (Ascendant) - Top-left triangle
      { x: padding + cellWidth * 0.25, y: padding + cellHeight * 0.25, house: 1, area: "triangle-tl" },
      // House 2 - Top row, left cell
      { x: padding + cellWidth * 0.5, y: padding + cellHeight * 0.4, house: 2, area: "top-left" },
      // House 3 - Top row, middle-left cell
      { x: padding + cellWidth * 1.5, y: padding + cellHeight * 0.4, house: 3, area: "top-center-left" },
      // House 4 - Top row, middle-right cell
      { x: padding + cellWidth * 2.5, y: padding + cellHeight * 0.4, house: 4, area: "top-center-right" },
      // House 5 - Top-right triangle
      { x: padding + cellWidth * 3.75, y: padding + cellHeight * 0.25, house: 5, area: "triangle-tr" },
      // House 6 - Right column, top cell
      { x: padding + cellWidth * 3.6, y: padding + cellHeight * 1.5, house: 6, area: "right-top" },
      // House 7 - Right column, bottom cell
      { x: padding + cellWidth * 3.6, y: padding + cellHeight * 2.5, house: 7, area: "right-bottom" },
      // House 8 - Bottom-right triangle
      { x: padding + cellWidth * 3.75, y: padding + cellHeight * 3.75, house: 8, area: "triangle-br" },
      // House 9 - Bottom row, right cell
      { x: padding + cellWidth * 2.5, y: padding + cellHeight * 3.6, house: 9, area: "bottom-right" },
      // House 10 - Bottom row, middle-right cell
      { x: padding + cellWidth * 1.5, y: padding + cellHeight * 3.6, house: 10, area: "bottom-center-right" },
      // House 11 - Bottom row, middle-left cell
      { x: padding + cellWidth * 0.5, y: padding + cellHeight * 3.6, house: 11, area: "bottom-center-left" },
      // House 12 - Bottom-left triangle
      { x: padding + cellWidth * 0.25, y: padding + cellHeight * 3.75, house: 12, area: "triangle-bl" },
    ]

    // Draw house content
    housePositions.forEach((pos) => {
      const houseData = houses[pos.house]
      if (!houseData) return

      const isTriangle = pos.area.includes("triangle")
      const maxWidth = isTriangle ? cellWidth * 0.7 : cellWidth * 0.9

      // Highlight Ascendant (1st house)
      if (pos.house === 1) {
        ctx.fillStyle = "rgba(124, 58, 237, 0.1)"
        ctx.fillRect(pos.x - maxWidth / 2, pos.y - 10, maxWidth, 100)

        ctx.strokeStyle = "#dc2626"
        ctx.lineWidth = 3
        ctx.strokeRect(pos.x - maxWidth / 2, pos.y - 10, maxWidth, 100)
      }

      // Draw house number
      ctx.font = "bold 14px Arial"
      ctx.fillStyle = "#7c3aed"
      ctx.textAlign = "center"
      ctx.textBaseline = "top"
      ctx.fillText(pos.house.toString(), pos.x, pos.y)

      // Draw zodiac sign
      ctx.font = "12px Arial"
      ctx.fillStyle = "#1f2937"
      ctx.textAlign = "center"
      ctx.textBaseline = "top"

      const zodiacSymbol = getZodiacSymbol(houseData.sign)
      ctx.fillText(zodiacSymbol, pos.x, pos.y + 18)

      // Sign name (abbreviated)
      ctx.font = "10px Arial"
      ctx.fillText(houseData.sign.substring(0, 3), pos.x, pos.y + 32)

      // Draw degree
      ctx.font = "9px Arial"
      ctx.fillStyle = "#6b7280"
      ctx.fillText(`${houseData.degree}°`, pos.x, pos.y + 44)

      // Draw nakshatra (abbreviated)
      ctx.font = "8px Arial"
      ctx.fillStyle = "#8b5cf6"
      const nakshatraAbbr = houseData.nakshatra.substring(0, 4)
      ctx.fillText(nakshatraAbbr, pos.x, pos.y + 54)

      // Draw sub-lord
      ctx.font = "8px Arial"
      ctx.fillStyle = "#059669"
      ctx.fillText(`SL: ${getSubLordSymbol(houseData.subLord)}`, pos.x, pos.y + 64)

      // Draw planets
      if (houseData.planets && houseData.planets.length > 0) {
        ctx.font = "12px Arial"
        ctx.fillStyle = "#dc2626"
        ctx.textAlign = "center"
        ctx.textBaseline = "top"

        houseData.planets.forEach((planet: any, index: number) => {
          const planetY = pos.y + 76 + index * 14
          let planetText = getPlanetSymbol(planet.name)

          // Add retrograde indicator
          if (planet.retrograde) {
            planetText += "℞"
          }

          ctx.fillText(planetText, pos.x, planetY)

          // Add degree for planets
          ctx.font = "7px Arial"
          ctx.fillStyle = "#6b7280"
          ctx.fillText(`${planet.degree}°`, pos.x + 15, planetY + 2)
          ctx.font = "12px Arial"
          ctx.fillStyle = "#dc2626"
        })
      }

      // Add Ascendant label
      if (pos.house === 1) {
        ctx.font = "bold 12px Arial"
        ctx.fillStyle = "#dc2626"
        ctx.textAlign = "center"
        ctx.textBaseline = "bottom"
        ctx.fillText("ASC", pos.x, pos.y - 12)
      }

      // Add 7th house (Descendant) highlight
      if (pos.house === 7) {
        ctx.strokeStyle = "#dc2626"
        ctx.lineWidth = 2
        ctx.strokeRect(pos.x - maxWidth / 2, pos.y - 10, maxWidth, 100)

        ctx.font = "bold 10px Arial"
        ctx.fillStyle = "#dc2626"
        ctx.textAlign = "center"
        ctx.textBaseline = "bottom"
        ctx.fillText("DSC", pos.x, pos.y - 12)
      }
    })

    // Add chart title
    ctx.font = "bold 18px Arial"
    ctx.fillStyle = "#7c3aed"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    ctx.fillText("KP New South Indian Chart", size / 2, 5)

    // Add KP New indicators
    ctx.font = "10px Arial"
    ctx.fillStyle = "#059669"
    ctx.textAlign = "left"
    ctx.textBaseline = "top"
    ctx.fillText("SL = Sub-Lord | ℞ = Retrograde", padding, size - 20)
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
    }
    return symbols[planet] || planet.charAt(0)
  }

  // Helper function to get sub-lord symbols
  function getSubLordSymbol(subLord: string): string {
    const symbols: Record<string, string> = {
      Sun: "Su",
      Moon: "Mo",
      Mercury: "Me",
      Venus: "Ve",
      Mars: "Ma",
      Jupiter: "Ju",
      Saturn: "Sa",
      Rahu: "Ra",
      Ketu: "Ke",
    }
    return symbols[subLord] || subLord.substring(0, 2)
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        className="max-w-full border-2 border-purple-200 rounded-lg shadow-lg"
      />

      {/* Enhanced Chart Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl text-sm">
        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Chart Details</h4>
          <div className="space-y-1">
            <div>
              <span className="font-medium">Ascendant:</span> {houses[1]?.sign} {houses[1]?.degree}°
            </div>
            <div>
              <span className="font-medium">Nakshatra:</span> {houses[1]?.nakshatra}
            </div>
            <div>
              <span className="font-medium">Sub-Lord:</span> {houses[1]?.subLord}
            </div>
            <div>
              <span className="font-medium">KP Number:</span> {houses[1]?.kpNumber}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Key Houses for Cricket</h4>
          <div className="space-y-1 text-xs">
            <div>
              <span className="font-medium">1st House:</span> {houses[1]?.sign} - Strength: {houses[1]?.strength}%
            </div>
            <div>
              <span className="font-medium">6th House:</span> {houses[6]?.sign} - Strength: {houses[6]?.strength}%
            </div>
            <div>
              <span className="font-medium">7th House:</span> {houses[7]?.sign} - Strength: {houses[7]?.strength}%
            </div>
            <div>
              <span className="font-medium">11th House:</span> {houses[11]?.sign} - Strength: {houses[11]?.strength}%
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300">Planetary Distribution</h4>
          <div className="space-y-1 text-xs max-h-24 overflow-y-auto">
            {Object.entries(houses).map(([houseNum, houseData]) => {
              if (!houseData.planets || houseData.planets.length === 0) return null
              return (
                <div key={houseNum}>
                  <span className="font-medium">H{houseNum}:</span>{" "}
                  {houseData.planets.map((p: any) => `${p.name}${p.retrograde ? "℞" : ""}`).join(", ")}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* KP New Features */}
      <div className="w-full max-w-4xl">
        <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">KP New Advanced Features</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
          <div className="p-2 border rounded bg-purple-50 dark:bg-purple-950/20">
            <span className="font-medium">Enhanced Sub-Lords:</span> 249-fold division system
          </div>
          <div className="p-2 border rounded bg-blue-50 dark:bg-blue-950/20">
            <span className="font-medium">Precise Nakshatras:</span> Exact degree calculations
          </div>
          <div className="p-2 border rounded bg-green-50 dark:bg-green-950/20">
            <span className="font-medium">Retrograde Analysis:</span> Motion direction effects
          </div>
          <div className="p-2 border rounded bg-yellow-50 dark:bg-yellow-950/20">
            <span className="font-medium">KP Numbers:</span> Horary significance (1-249)
          </div>
        </div>
      </div>
    </div>
  )
}
