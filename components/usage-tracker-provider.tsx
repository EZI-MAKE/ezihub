"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { UsageTracker } from "@/lib/usage-tracker"

interface UsageContextType {
  remainingTime: number
  isBlocked: boolean
  canUse: boolean
  plan: "free" | "premium" | "enterprise"
  formatTime: (ms: number) => string
}

const UsageContext = createContext<UsageContextType | undefined>(undefined)

export function UsageTrackerProvider({ children }: { children: ReactNode }) {
  const [usageState, setUsageState] = useState({
    remainingTime: Number.POSITIVE_INFINITY,
    isBlocked: false,
    canUse: true,
    plan: "free" as const,
  })

  useEffect(() => {
    const tracker = UsageTracker.getInstance()

    const updateUsageState = () => {
      const { canUse, remainingTime, isBlocked } = tracker.checkUsageLimit()
      const { plan } = tracker.getUsageData()

      setUsageState({
        remainingTime,
        isBlocked,
        canUse,
        plan,
      })
    }

    // Initial check
    updateUsageState()

    // Start tracking
    tracker.startTracking()

    // Update every minute
    const interval = setInterval(updateUsageState, 60000)

    return () => {
      clearInterval(interval)
      tracker.stopTracking()
    }
  }, [])

  return (
    <UsageContext.Provider
      value={{
        ...usageState,
        formatTime: (ms: number) => UsageTracker.getInstance().formatTime(ms),
      }}
    >
      {children}
    </UsageContext.Provider>
  )
}

export function useUsageTracker() {
  const context = useContext(UsageContext)
  if (context === undefined) {
    throw new Error("useUsageTracker must be used within a UsageTrackerProvider")
  }
  return context
}
