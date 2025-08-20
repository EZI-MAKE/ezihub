export interface UsageData {
  dailyUsage: number // in milliseconds
  lastResetDate: string
  plan: "free" | "premium" | "enterprise"
  isBlocked: boolean
  blockStartTime?: number
}

export class UsageTracker {
  private static instance: UsageTracker
  private startTime: number | null = null
  private intervalId: NodeJS.Timeout | null = null

  static getInstance(): UsageTracker {
    if (!UsageTracker.instance) {
      UsageTracker.instance = new UsageTracker()
    }
    return UsageTracker.instance
  }

  startTracking(): void {
    if (this.startTime) return // Already tracking

    this.startTime = Date.now()
    this.intervalId = setInterval(() => {
      this.updateUsage()
    }, 60000) // Update every minute
  }

  stopTracking(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
    if (this.startTime) {
      this.updateUsage()
      this.startTime = null
    }
  }

  private updateUsage(): void {
    if (!this.startTime) return

    const currentTime = Date.now()
    const sessionTime = currentTime - this.startTime

    const usageData = this.getUsageData()
    usageData.dailyUsage += sessionTime

    this.saveUsageData(usageData)
    this.startTime = currentTime // Reset start time for next interval
  }

  getUsageData(): UsageData {
    const stored = localStorage.getItem("ezimake_usage")
    const today = new Date().toDateString()

    if (stored) {
      const data: UsageData = JSON.parse(stored)

      // Reset if it's a new day
      if (data.lastResetDate !== today) {
        data.dailyUsage = 0
        data.lastResetDate = today
        data.isBlocked = false
        delete data.blockStartTime
      }

      // Check if block period has expired (20 hours)
      if (data.isBlocked && data.blockStartTime) {
        const blockDuration = Date.now() - data.blockStartTime
        if (blockDuration >= 20 * 60 * 60 * 1000) {
          // 20 hours in milliseconds
          data.isBlocked = false
          delete data.blockStartTime
        }
      }

      return data
    }

    return {
      dailyUsage: 0,
      lastResetDate: today,
      plan: "free",
      isBlocked: false,
    }
  }

  private saveUsageData(data: UsageData): void {
    localStorage.setItem("ezimake_usage", JSON.stringify(data))
  }

  checkUsageLimit(): { canUse: boolean; remainingTime: number; isBlocked: boolean } {
    const data = this.getUsageData()

    if (data.plan !== "free") {
      return { canUse: true, remainingTime: Number.POSITIVE_INFINITY, isBlocked: false }
    }

    if (data.isBlocked) {
      return { canUse: false, remainingTime: 0, isBlocked: true }
    }

    const limit = 3.5 * 60 * 60 * 1000 // 3.5 hours in milliseconds
    const remainingTime = limit - data.dailyUsage

    if (remainingTime <= 0) {
      // Block the user
      data.isBlocked = true
      data.blockStartTime = Date.now()
      this.saveUsageData(data)
      return { canUse: false, remainingTime: 0, isBlocked: true }
    }

    return { canUse: true, remainingTime, isBlocked: false }
  }

  formatTime(milliseconds: number): string {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60))
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  upgradePlan(plan: "premium" | "enterprise"): void {
    const data = this.getUsageData()
    data.plan = plan
    data.isBlocked = false
    delete data.blockStartTime
    this.saveUsageData(data)
  }
}
