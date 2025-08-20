"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { EmbotChat } from "@/components/embot-chat"
import { CreditsDisplay } from "@/components/credits-display"
import { CreditsTracker } from "@/lib/credits-tracker"
import { Sparkles, Home, FolderOpen, ImageIcon, Settings, Bell, User, LogOut, Menu, X, Lock } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams, usePathname } from "next/navigation"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [continueWithFree, setContinueWithFree] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const isGuest = searchParams.get("guest") === "true"
  const creditsTracker = CreditsTracker.getInstance()

  useEffect(() => {
    const creditsStatus = creditsTracker.checkCreditsStatus()
    setContinueWithFree(creditsStatus.continueWithFree)
  }, [creditsTracker])

  const handleSignOut = () => {
    localStorage.removeItem("auth-token")
    router.push("/")
  }

  const isBlockedPage =
    continueWithFree && (pathname === "/dashboard" || pathname === "/library" || pathname === "/assets")

  return (
    <div className="min-h-screen bg-gray-900">
      {isBlockedPage && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-[1px]">
          <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
            {children}
          </div>
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-60">
            <Card className="bg-gray-800/95 border-gray-700 p-6 text-center max-w-sm">
              <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">View-Only Mode</h3>
              <p className="text-gray-400 text-sm mb-4">
                You're in view-only mode. Upgrade to Premium to interact with content.
              </p>
              <Link href="/pricing">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">Upgrade to Premium</Button>
              </Link>
            </Card>
          </div>
        </div>
      )}

      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="border-gray-700 bg-gray-800/80 backdrop-blur-sm text-white"
        >
          {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-gray-800/95 backdrop-blur-sm border-r border-gray-700 z-40 transform transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white font-serif">EziMake HUB</span>
          </Link>

          {/* Guest Mode Banner */}
          {isGuest && (
            <Card className="bg-yellow-900/20 border-yellow-700/50 p-3 mb-6">
              <p className="text-yellow-400 text-sm font-medium">Guest Mode</p>
              <p className="text-yellow-300/80 text-xs">Limited features available</p>
              <Button size="sm" className="w-full mt-2 bg-yellow-600 hover:bg-yellow-700" asChild>
                <Link href="/auth/signup">Upgrade Account</Link>
              </Button>
            </Card>
          )}

          {continueWithFree && (
            <Card className="bg-orange-900/20 border-orange-700/50 p-3 mb-6">
              <p className="text-orange-400 text-sm font-medium">View-Only Mode</p>
              <p className="text-orange-300/80 text-xs">Credits exhausted - upgrade to continue creating</p>
              <Button size="sm" className="w-full mt-2 bg-purple-600 hover:bg-purple-700" asChild>
                <Link href="/pricing">Upgrade Now</Link>
              </Button>
            </Card>
          )}

          {/* Navigation */}
          <nav className="space-y-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>

            <Link
              href="/library"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
            >
              <FolderOpen className="w-5 h-5" />
              <span>Project Library</span>
            </Link>

            <Link
              href="/assets"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
            >
              <ImageIcon className="w-5 h-5" />
              <span>Asset Library</span>
            </Link>

            <Separator className="my-4 bg-gray-700" />

            <Link
              href="/notifications"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
            </Link>

            <Link
              href="/settings"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>

            {!isGuest && (
              <Link
                href="/profile"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
              >
                <User className="w-5 h-5" />
                <span>Profile</span>
              </Link>
            )}
          </nav>

          {/* Sign Out */}
          <div className="absolute bottom-6 left-6 right-6">
            <Button
              variant="outline"
              className="w-full border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700/50 bg-transparent"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4 mr-2" />
              {isGuest ? "Exit Guest Mode" : "Sign Out"}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        <div className="p-6 lg:p-8">
          {isBlockedPage ? <div className="pointer-events-none opacity-50">{children}</div> : children}
        </div>
      </main>

      <EmbotChat context="dashboard" />

      <CreditsDisplay />

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
