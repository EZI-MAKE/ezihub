"use client"

import { useState, useEffect } from "react"
import { CreditsTracker } from "@/lib/credits-tracker"
import { CreditCard, Infinity } from "lucide-react"

export function CreditsDisplay() {
  const [credits, setCredits] = useState(0)
  const [plan, setPlan] = useState<"free" | "premium" | "enterprise">("free")
  const creditsTracker = CreditsTracker.getInstance()

  useEffect(() => {
    const updateCredits = () => {
      const creditsData = creditsTracker.getCreditsData()
      setCredits(creditsData.dailyCredits)
      setPlan(creditsData.plan)
    }

    updateCredits()
    const interval = setInterval(updateCredits, 1000) // Update every second

    return () => clearInterval(interval)
  }, [creditsTracker])

  if (plan !== "free") {
    return (
      <div className="fixed bottom-6 left-6 z-40 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-lg px-3 py-2 flex items-center gap-2">
        <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
          <Infinity className="w-3 h-3 text-white" />
        </div>
        <span className="text-white text-sm font-medium">{plan === "premium" ? "Premium" : "Enterprise"}</span>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 left-6 z-40 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-lg px-3 py-2 flex gap-2 items-center">
      <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
        <CreditCard className="w-3 h-3 text-white" />
      </div>
      <span className="text-white text-sm font-medium">{credits} credits</span>
    </div>
  )
}
