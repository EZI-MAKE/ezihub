"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Zap } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export function TimesUpScreen() {
  const [timeUntilReset, setTimeUntilReset] = useState("")
  const [keysPressed, setKeysPressed] = useState(new Set<string>())

  useEffect(() => {
    const updateCountdown = () => {
      const stored = localStorage.getItem("ezimake_usage")
      if (!stored) return

      const data = JSON.parse(stored)
      if (!data.blockStartTime) return

      const blockDuration = Date.now() - data.blockStartTime
      const remainingBlock = 20 * 60 * 60 * 1000 - blockDuration // 20 hours - elapsed time

      if (remainingBlock <= 0) {
        // Block period expired, reload the page
        window.location.reload()
        return
      }

      const hours = Math.floor(remainingBlock / (1000 * 60 * 60))
      const minutes = Math.floor((remainingBlock % (1000 * 60 * 60)) / (1000 * 60))
      setTimeUntilReset(`${hours}h ${minutes}m`)
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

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
      // Reset usage data and redirect to dashboard
      localStorage.removeItem("ezimake_usage")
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
              <Clock className="w-12 h-12 text-red-400" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-white mb-2">Time's Up!</CardTitle>
          <CardDescription className="text-gray-400 text-lg">
            You've reached your daily usage limit of 3.5 hours
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-300 mb-2">Come back in:</p>
            <p className="text-2xl font-bold text-purple-400">{timeUntilReset}</p>
          </div>

          <div className="space-y-3">
            <p className="text-gray-400 text-sm">
              Free users get 3.5 hours of creative time per day. Want unlimited access?
            </p>

            <Link href="/pricing">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                <Zap className="w-4 h-4 mr-2" />
                Upgrade to Premium - $30/month
              </Button>
            </Link>

            <div className="text-xs text-gray-500 space-y-1">
              <p>✓ Unlimited daily usage</p>
              <p>✓ Full EMbot AI assistant</p>
              <p>✓ File imports & advanced tools</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
