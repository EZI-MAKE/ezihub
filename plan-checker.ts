export interface UserPlan {
  type: "free" | "premium" | "enterprise"
  isAuthenticated: boolean
  email?: string
}

export class PlanChecker {
  static getUserPlan(): UserPlan {
    if (typeof window === "undefined") {
      return { type: "free", isAuthenticated: false }
    }

    const authToken = localStorage.getItem("auth-token")
    const userEmail = localStorage.getItem("user-email")
    const isAuthenticated = !!authToken && authToken !== "guest"

    // In a real app, this would check the user's subscription from a database
    // For now, we'll simulate plan checking based on stored data
    const storedPlan = localStorage.getItem("user-plan") as "free" | "premium" | "enterprise" | null

    return {
      type: storedPlan || "free",
      isAuthenticated,
      email: userEmail || undefined,
    }
  }

  static canUseEMbot(): boolean {
    const plan = this.getUserPlan()
    return plan.type === "premium" || plan.type === "enterprise"
  }

  static canImportFiles(): boolean {
    const plan = this.getUserPlan()
    return plan.isAuthenticated && (plan.type === "premium" || plan.type === "enterprise")
  }

  static hasUnlimitedUsage(): boolean {
    const plan = this.getUserPlan()
    return plan.type === "premium" || plan.type === "enterprise"
  }

  static canUseMultipleDevices(): boolean {
    const plan = this.getUserPlan()
    return plan.type === "enterprise"
  }

  static upgradePlan(newPlan: "premium" | "enterprise"): void {
    localStorage.setItem("user-plan", newPlan)

    // Also update usage tracker
    const usageData = localStorage.getItem("ezimake_usage")
    if (usageData) {
      const data = JSON.parse(usageData)
      data.plan = newPlan
      data.isBlocked = false
      delete data.blockStartTime
      localStorage.setItem("ezimake_usage", JSON.stringify(data))
    }
  }
}
