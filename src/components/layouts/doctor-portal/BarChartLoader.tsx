import React, { useEffect, useState } from 'react'

const BarChartSkeleton: React.FC<{ barCounts: number }> = ({ barCounts }) => {
  const [heights, setHeights] = useState<number[]>([])

  useEffect(() => {
    const generateHeights = () =>
      Array.from(
        { length: barCounts },
        () => Math.floor(Math.random() * 70) + 20,
      )

    setHeights(generateHeights())

    const interval = setInterval(() => {
      setHeights(generateHeights())
    }, 1500)

    return () => clearInterval(interval)
  }, [barCounts])

  return (
    <div className="flex flex-col items-center text-center gap-2 mr-8 pl-4">
      <div className="flex items-end justify-evenly ml-14 border-l border-b border-gray-300 h-[400px] animate-pulse overflow-hidden w-full">
        {heights.map((height, i) => (
          <div
            key={`bar-${i}-${height}`}
            className="bg-gray-300 min-w-[10px] transition-all duration-500 ease-in-out"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <p className="text-gray-500 text-sm">Loading data</p>
    </div>
  )
}

export default BarChartSkeleton
