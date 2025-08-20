"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ArrowRight, Sparkles, Github, Mail } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      alert("Please enter both email and password")
      return
    }

    setIsLoading(true)

    try {
      // Simulate authentication delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      localStorage.setItem("auth-token", "authenticated-user")
      localStorage.setItem("user-email", email)
      localStorage.setItem("auth-status", "authenticated")
      localStorage.setItem("user-plan", "premium") // Default to premium for signed-in users
      localStorage.setItem("user-name", email.split("@")[0])

      window.location.href = "/dashboard"
    } catch (error) {
      console.error("Sign in error:", error)
      alert("Sign in failed. Please try again.")
      setIsLoading(false)
    }
  }

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      localStorage.setItem("auth-token", `${provider}-authenticated`)
      localStorage.setItem("user-email", `user@${provider}.com`)
      localStorage.setItem("auth-status", "authenticated")
      localStorage.setItem("user-plan", "premium")
      localStorage.setItem("user-name", `${provider} User`)

      window.location.href = "/dashboard"
    } catch (error) {
      console.error("Social login error:", error)
      alert("Social login failed. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen particle-bg flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            {/* Updated brand name to EziMake HUB */}
            <span className="text-2xl font-bold text-white font-serif">EziMake HUB</span>
          </Link>
          <h1 className="text-3xl font-serif font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-400">Sign in to continue creating</p>
        </div>

        <Card className="feature-panel p-8">
          <form className="space-y-6" onSubmit={handleSignIn}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                disabled={isLoading}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-400">
                <input type="checkbox" className="rounded border-gray-700 bg-gray-800" />
                Remember me
              </label>
              <Link href="/auth/forgot-password" className="text-purple-400 hover:text-purple-300">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full glow-button bg-purple-600 hover:bg-purple-700 text-white py-3"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
              {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <Separator className="bg-gray-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-gray-800 px-3 text-gray-400 text-sm">or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <Button
                variant="outline"
                className="border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700"
                onClick={() => handleSocialLogin("github")}
                disabled={isLoading}
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
              <Button
                variant="outline"
                className="border-gray-700 bg-gray-800/50 text-white hover:bg-gray-700"
                onClick={() => handleSocialLogin("google")}
                disabled={isLoading}
              >
                <Mail className="w-4 h-4 mr-2" />
                Google
              </Button>
            </div>

            <Button variant="ghost" className="w-full mt-4 text-gray-400 hover:text-white hover:bg-gray-800/50" asChild>
              <Link href="/dashboard">Continue as Guest</Link>
            </Button>
          </div>

          <div className="mt-8 text-center text-sm text-gray-400">
            {"Don't have an account? "}
            <Link href="/auth/signup" className="text-purple-400 hover:text-purple-300 font-semibold">
              Sign up
            </Link>
          </div>
        </Card>
      </div>
    </main>
  )
}
