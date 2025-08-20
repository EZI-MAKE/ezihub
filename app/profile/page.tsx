"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User, Calendar, Crown, Zap, Star } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { PlanChecker } from "@/lib/plan-checker"

export default function ProfilePage() {
  const [userPlan, setUserPlan] = useState(PlanChecker.getUserPlan())
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  useEffect(() => {
    const storedEmail = localStorage.getItem("user-email") || ""
    const storedName = localStorage.getItem("user-name") || "Creative User"
    setEmail(storedEmail)
    setName(storedName)
  }, [])

  const handleSaveProfile = () => {
    localStorage.setItem("user-name", name)
    localStorage.setItem("user-email", email)
    alert("Profile updated successfully!")
  }

  const getPlanIcon = () => {
    switch (userPlan.type) {
      case "premium":
        return <Zap className="w-5 h-5 text-purple-400" />
      case "enterprise":
        return <Crown className="w-5 h-5 text-yellow-400" />
      default:
        return <Star className="w-5 h-5 text-gray-400" />
    }
  }

  const getPlanColor = () => {
    switch (userPlan.type) {
      case "premium":
        return "bg-purple-600"
      case "enterprise":
        return "bg-yellow-600"
      default:
        return "bg-gray-600"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600/20 rounded-lg">
                <User className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white font-serif">Profile</h1>
                <p className="text-gray-400">Manage your account information</p>
              </div>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Personal Information */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Personal Information</CardTitle>
              <CardDescription className="text-gray-400">
                Update your personal details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-gray-800/50 border-gray-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-800/50 border-gray-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Account Status</Label>
                <div className="flex items-center gap-2">
                  <Badge className={`${userPlan.isAuthenticated ? "bg-green-600" : "bg-gray-600"} text-white`}>
                    {userPlan.isAuthenticated ? "Signed In" : "Guest"}
                  </Badge>
                  {!userPlan.isAuthenticated && (
                    <Link href="/auth/signin">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        Sign In
                      </Button>
                    </Link>
                  )}
                </div>
              </div>

              <Button onClick={handleSaveProfile} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Subscription Information */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Subscription Plan</CardTitle>
              <CardDescription className="text-gray-400">
                Manage your subscription and billing information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  {getPlanIcon()}
                  <div>
                    <h3 className="font-semibold text-white capitalize">{userPlan.type} Plan</h3>
                    <p className="text-sm text-gray-400">
                      {userPlan.type === "free" && "3.5 hours daily usage"}
                      {userPlan.type === "premium" && "$30/month - Unlimited usage"}
                      {userPlan.type === "enterprise" && "$90/month - Multi-device support"}
                    </p>
                  </div>
                </div>
                <Badge className={`${getPlanColor()} text-white`}>Current</Badge>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-white">Plan Features:</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  {userPlan.type === "free" && (
                    <>
                      <li>• 3.5 hours daily usage limit</li>
                      <li>• Basic creation tools</li>
                      <li>• Template library access</li>
                      <li className="text-red-400">• No EMbot AI assistant</li>
                      <li className="text-red-400">• No file imports</li>
                    </>
                  )}
                  {userPlan.type === "premium" && (
                    <>
                      <li className="text-green-400">• Unlimited daily usage</li>
                      <li className="text-green-400">• Full EMbot AI assistant</li>
                      <li className="text-green-400">• File import & upload</li>
                      <li className="text-green-400">• Advanced creation tools</li>
                      <li className="text-green-400">• Priority support</li>
                    </>
                  )}
                  {userPlan.type === "enterprise" && (
                    <>
                      <li className="text-green-400">• Everything in Premium</li>
                      <li className="text-green-400">• Use on 20+ devices</li>
                      <li className="text-green-400">• Team collaboration</li>
                      <li className="text-green-400">• Advanced analytics</li>
                      <li className="text-green-400">• Dedicated support</li>
                    </>
                  )}
                </ul>
              </div>

              {userPlan.type === "free" && (
                <Link href="/pricing">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Upgrade Plan</Button>
                </Link>
              )}

              {userPlan.type !== "free" && (
                <div className="flex items-center gap-2 p-3 bg-green-600/10 rounded-lg border border-green-600/20">
                  <Calendar className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-400">Next billing: January 15, 2025</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
