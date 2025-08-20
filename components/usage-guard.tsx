"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { CreditsTracker } from "@/lib/credits-tracker"
import { OutOfCreditsScreen } from "./out-of-credits-screen"
import { usePathname } from "next/navigation"

export function UsageGuard({ children }: { children: React.ReactNode }) {
  const [isOutOfCredits, setIsOutOfCredits] = useState(false)
  const [continueWithFree, setContinueWithFree] = useState(false)
  const creditsTracker = CreditsTracker.getInstance()
  const pathname = usePathname()

  useEffect(() => {
    const checkCreditsStatus = () => {
      const creditsStatus = creditsTracker.checkCreditsStatus()
      setIsOutOfCredits(creditsStatus.isOutOfCredits)
      setContinueWithFree(creditsStatus.continueWithFree)
    }

    checkCreditsStatus()
    const interval = setInterval(checkCreditsStatus, 1000) // Check every second

    return () => clearInterval(interval)
  }, [creditsTracker])

  // Show out of credits screen if user hasn't chosen to continue with free plan
  // Allow access to pricing page even when out of credits
  if (isOutOfCredits && !continueWithFree && pathname !== "/pricing") {
    return <OutOfCreditsScreen />
  }

  return <>{children}</>
}
