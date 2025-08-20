"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, Gift, Zap, Info, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const notifications = [
  {
    id: 1,
    type: "discount",
    title: "50% Off Premium Plan!",
    message:
      "Limited time offer - Upgrade to Premium for just $15/month. Unlock unlimited usage and EMbot AI assistant.",
    date: "2 hours ago",
    icon: Gift,
    color: "text-green-400",
    bgColor: "bg-green-400/10",
    action: { text: "Claim Offer", href: "/pricing" },
  },
  {
    id: 2,
    type: "update",
    title: "New Film Editing Features",
    message: "We've added advanced color grading tools and AI-powered scene detection to the film editor.",
    date: "1 day ago",
    icon: Zap,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    action: { text: "Try Now", href: "/create/film" },
  },
  {
    id: 3,
    type: "info",
    title: "Usage Reminder",
    message: "You have 2 hours and 15 minutes remaining in your daily free usage limit.",
    date: "3 hours ago",
    icon: Info,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    id: 4,
    type: "discount",
    title: "Enterprise Plan Special",
    message: "Get 2 months free when you upgrade to Enterprise. Perfect for teams and businesses.",
    date: "2 days ago",
    icon: Gift,
    color: "text-green-400",
    bgColor: "bg-green-400/10",
    action: { text: "Learn More", href: "/pricing" },
  },
  {
    id: 5,
    type: "update",
    title: "EMbot AI Improvements",
    message:
      "EMbot now provides better code suggestions and can help with music composition. Available on Premium and Enterprise plans.",
    date: "3 days ago",
    icon: Zap,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
]

export default function NotificationsPage() {
  const [dismissedNotifications, setDismissedNotifications] = useState<number[]>([])

  const dismissNotification = (id: number) => {
    setDismissedNotifications([...dismissedNotifications, id])
  }

  const visibleNotifications = notifications.filter((n) => !dismissedNotifications.includes(n.id))

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600/20 rounded-lg">
                <Bell className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white font-serif">Notifications</h1>
                <p className="text-gray-400">Stay updated with discounts and new features</p>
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

      {/* Notifications */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {visibleNotifications.length === 0 ? (
          <div className="text-center py-16">
            <div className="p-4 bg-gray-800/50 rounded-full w-16 h-16 mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">All caught up!</h3>
            <p className="text-gray-500">No new notifications at the moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleNotifications.map((notification) => {
              const Icon = notification.icon
              return (
                <Card key={notification.id} className="bg-gray-900 border-gray-800">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${notification.bgColor}`}>
                          <Icon className={`w-5 h-5 ${notification.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-lg text-white">{notification.title}</CardTitle>
                            {notification.type === "discount" && (
                              <Badge className="bg-green-600 text-white text-xs">Limited Time</Badge>
                            )}
                            {notification.type === "update" && (
                              <Badge className="bg-purple-600 text-white text-xs">New</Badge>
                            )}
                          </div>
                          <CardDescription className="text-gray-400 text-sm">{notification.date}</CardDescription>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => dismissNotification(notification.id)}
                        className="text-gray-400 hover:text-white hover:bg-gray-800 p-1"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-300 mb-4">{notification.message}</p>
                    {notification.action && (
                      <Link href={notification.action.href}>
                        <Button
                          className={`${
                            notification.type === "discount"
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-purple-600 hover:bg-purple-700"
                          } text-white`}
                        >
                          {notification.action.text}
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
