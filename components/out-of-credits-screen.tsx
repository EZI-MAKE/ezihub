"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, Zap, Eye } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { CreditsTracker } from "@/lib/credits-tracker"

export function OutOfCreditsScreen() {
  const [keysPressed, setKeysPressed] = useState(new Set<string>())
  const creditsTracker = CreditsTracker.getInstance()

  const handleContinueWithFree = () => {
    creditsTracker.continueWithFreePlan()
    window.location.reload()
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setKeysPressed((prev) => new Set([...prev, e.key.toLowerCase()]))
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setKeysPressed((prev) => {
        const newSet = new Set(prev)
        newSet.delete(e.key.toLowerCase())
        return newSet
      })
    }

    const requiredKeys = ["t", "p", "r", "d", "v"]
    const hasAllKeys = requiredKeys.every((key) => keysPressed.has(key))

    if (hasAllKeys && keysPressed.size === requiredKeys.length) {
      // Reset credits data and redirect to dashboard
      localStorage.removeItem("ezimake_credits")
      window.location.href = "/dashboard"
      return
    }

    document.addEventListener("keydown", handleKeyDown, { capture: true })
    document.addEventListener("keyup", handleKeyUp, { capture: true })

    return () => {
      document.removeEventListener("keydown", handleKeyDown, { capture: true })
      document.removeEventListener("keyup", handleKeyUp, { capture: true })
    }
  }, [keysPressed])

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full bg-gray-900 border-gray-800 text-center">
        <CardHeader className="pb-4">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-red-600/20 rounded-full">
              <CreditCard className="w-12 h-12 text-red-400" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-white mb-2">Out of Credits!</CardTitle>
          <CardDescription className="text-gray-400 text-lg">
            You've used all your daily credits (100/100)
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-300 mb-2">Credits reset in:</p>
            <p className="text-2xl font-bold text-purple-400">
              {new Date(Date.now() + (24 - new Date().getHours()) * 60 * 60 * 1000).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-gray-400 text-sm">Free users get 100 credits per day. Choose how to continue:</p>

            <Link href="/pricing">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                <Zap className="w-4 h-4 mr-2" />
                Upgrade to Premium - $30/month
              </Button>
            </Link>

            <Button
              onClick={handleContinueWithFree}
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
            >
              <Eye className="w-4 h-4 mr-2" />
              Continue with Free Plan
            </Button>

            <div className="text-xs text-gray-500 space-y-1">
              <p className="font-medium text-purple-400">Premium Benefits:</p>
              <p>✓ Unlimited daily credits</p>
              <p>✓ Full EMbot AI assistant</p>
              <p>✓ All creation tools unlocked</p>
            </div>

            <div className="text-xs text-gray-500 space-y-1 pt-2 border-t border-gray-700">
              <p className="font-medium text-gray-400">Free Plan Continue:</p>
              <p>• View-only access to dashboard</p>
              <p>• Browse projects and assets</p>
              <p>• No editing or creation features</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
