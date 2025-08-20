export interface CreditsData {
  dailyCredits: number
  lastResetDate: string
  plan: "free" | "premium" | "enterprise"
  isOutOfCredits: boolean
  continueWithFree: boolean
}

export class CreditsTracker {
  private static instance: CreditsTracker
  private static readonly DAILY_FREE_CREDITS = 100

  static getInstance(): CreditsTracker {
    if (!CreditsTracker.instance) {
      CreditsTracker.instance = new CreditsTracker()
    }
    return CreditsTracker.instance
  }

  getCreditsData(): CreditsData {
    const stored = localStorage.getItem("ezimake_credits")
    const today = new Date().toDateString()

    if (stored) {
      const data: CreditsData = JSON.parse(stored)

      // Reset if it's a new day
      if (data.lastResetDate !== today) {
        data.dailyCredits = CreditsTracker.DAILY_FREE_CREDITS
        data.lastResetDate = today
        data.isOutOfCredits = false
        data.continueWithFree = false
      }

      return data
    }

    return {
      dailyCredits: CreditsTracker.DAILY_FREE_CREDITS,
      lastResetDate: today,
      plan: "free",
      isOutOfCredits: false,
      continueWithFree: false,
    }
  }

  private saveCreditsData(data: CreditsData): void {
    localStorage.setItem("ezimake_credits", JSON.stringify(data))
  }

  deductCredits(amount: number): boolean {
    const data = this.getCreditsData()

    if (data.plan !== "free") {
      return true // Premium/Enterprise users have unlimited credits
    }

    if (data.continueWithFree) {
      return false // User chose to continue with free but can't perform actions
    }

    if (data.dailyCredits >= amount) {
      data.dailyCredits -= amount
      this.saveCreditsData(data)

      if (data.dailyCredits <= 0) {
        data.isOutOfCredits = true
        this.saveCreditsData(data)
      }

      return true
    }

    // Not enough credits
    data.isOutOfCredits = true
    this.saveCreditsData(data)
    return false
  }

  getRemainingCredits(): number {
    const data = this.getCreditsData()
    return data.plan === "free" ? data.dailyCredits : Number.POSITIVE_INFINITY
  }

  checkCreditsStatus(): {
    canUse: boolean
    remainingCredits: number
    isOutOfCredits: boolean
    continueWithFree: boolean
  } {
    const data = this.getCreditsData()

    if (data.plan !== "free") {
      return {
        canUse: true,
        remainingCredits: Number.POSITIVE_INFINITY,
        isOutOfCredits: false,
        continueWithFree: false,
      }
    }

    return {
      canUse: data.dailyCredits > 0 && !data.continueWithFree,
      remainingCredits: data.dailyCredits,
      isOutOfCredits: data.isOutOfCredits,
      continueWithFree: data.continueWithFree,
    }
  }

  continueWithFreePlan(): void {
    const data = this.getCreditsData()
    data.continueWithFree = true
    this.saveCreditsData(data)
  }

  upgradePlan(plan: "premium" | "enterprise"): void {
    const data = this.getCreditsData()
    data.plan = plan
    data.isOutOfCredits = false
    data.continueWithFree = false
    this.saveCreditsData(data)
  }

  // Credit deduction methods for different actions
  deductFileImport(): boolean {
    return this.deductCredits(5)
  }

  deductAssetUsage(): boolean {
    return this.deductCredits(5)
  }

  deductCodeLines(lines: number): boolean {
    const creditCost = Math.floor(lines / 10) * 5
    return creditCost > 0 ? this.deductCredits(creditCost) : true
  }

  deductEMbotMessage(): boolean {
    return this.deductCredits(5)
  }

  deductMusicFeature(): boolean {
    return this.deductCredits(2)
  }

  deductFilmFeature(): boolean {
    return this.deductCredits(2)
  }
}
