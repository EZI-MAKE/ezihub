"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for getting started with creative projects",
    icon: Star,
    features: [
      "3.5 hours daily usage",
      "Basic web & game creation",
      "Music production tools",
      "Film editing basics",
      "Template library access",
      "Community support",
    ],
    limitations: ["No EMbot AI assistant", "Limited export formats", "Watermarked exports", "No file imports"],
    popular: false,
    current: true,
  },
  {
    name: "Premium",
    price: "$30",
    period: "/month",
    description: "Unlimited creativity for serious creators",
    icon: Zap,
    features: [
      "Unlimited daily usage",
      "Full EMbot AI assistant",
      "Advanced creation tools",
      "All export formats",
      "File import & upload",
      "Priority support",
      "Collaboration features",
      "Custom templates",
    ],
    limitations: [],
    popular: true,
    current: false,
  },
  {
    name: "Enterprise",
    price: "$90",
    period: "/month",
    description: "Complete solution for teams and businesses",
    icon: Crown,
    features: [
      "Everything in Premium",
      "Use on 20+ devices per account",
      "Team collaboration",
      "Advanced analytics",
      "Custom branding",
      "API access",
      "Dedicated support",
      "Custom integrations",
      "White-label options",
    ],
    limitations: [],
    popular: false,
    current: false,
  },
]

export default function PricingPage() {
  const [selectedPayment, setSelectedPayment] = useState<"paypal" | "moneygram">("paypal")
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const handleUpgrade = (planName: string) => {
    setSelectedPlan(planName)
    // In a real app, this would integrate with payment processors
    alert(`Upgrading to ${planName} plan with ${selectedPayment}. Payment integration would be implemented here.`)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              EziMake
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 bg-transparent">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
            Choose Your Creative Plan
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Unlock unlimited creativity with our professional tools and AI assistance. Start free and upgrade when
            you're ready to take your projects to the next level.
          </p>
        </div>

        {/* Payment Method Selection */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-900 rounded-lg p-1 flex">
            <button
              onClick={() => setSelectedPayment("paypal")}
              className={`px-6 py-2 rounded-md transition-all ${
                selectedPayment === "paypal" ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              PayPal
            </button>
            <button
              onClick={() => setSelectedPayment("moneygram")}
              className={`px-6 py-2 rounded-md transition-all ${
                selectedPayment === "moneygram" ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              MoneyGram
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <Card
                key={plan.name}
                className={`relative bg-gray-900 border-gray-800 ${plan.popular ? "ring-2 ring-purple-500" : ""}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white">
                    Most Popular
                  </Badge>
                )}
                {plan.current && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-600 text-white">
                    Current Plan
                  </Badge>
                )}

                <CardHeader className="text-center pb-8">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-purple-600/20 rounded-full">
                      <Icon className="w-8 h-8 text-purple-400" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-1">{plan.period}</span>
                  </div>
                  <CardDescription className="text-gray-400 mt-2">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-400 mb-2">Included:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-300">
                          <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-red-400 mb-2">Limitations:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="flex items-center text-sm text-gray-400">
                            <div className="w-4 h-4 mr-2 flex-shrink-0">
                              <div className="w-2 h-2 bg-red-400 rounded-full mx-auto mt-1"></div>
                            </div>
                            {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>

                <CardFooter>
                  {plan.current ? (
                    <Button disabled className="w-full bg-gray-700 text-gray-400">
                      Current Plan
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleUpgrade(plan.name)}
                      className={`w-full ${
                        plan.popular
                          ? "bg-purple-600 hover:bg-purple-700"
                          : "bg-gray-800 hover:bg-gray-700 border border-gray-700"
                      }`}
                    >
                      Upgrade to {plan.name}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            )
          })}
        </div>

        {/* Payment Info */}
        <div className="mt-16 text-center">
          <div className="bg-gray-900 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">Payment Information</h3>
            <div className="text-gray-400 space-y-2">
              <p>• Secure payments processed through {selectedPayment === "paypal" ? "PayPal" : "MoneyGram"}</p>
              <p>• Cancel anytime, no long-term commitments</p>
              <p>• 30-day money-back guarantee</p>
              <p>• Instant access to premium features</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-900 rounded-lg p-6">
              <h4 className="font-semibold mb-2">What happens when I reach the daily limit?</h4>
              <p className="text-gray-400 text-sm">
                Free users get 3.5 hours of usage per day. When you reach this limit, you'll see a "Times Up" screen and
                can return after 20 hours or upgrade to a paid plan for unlimited access.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h4 className="font-semibold mb-2">Can I import files on the free plan?</h4>
              <p className="text-gray-400 text-sm">
                File imports require a signed-in account with a Premium or Enterprise plan. Free users can use templates
                and create from scratch.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h4 className="font-semibold mb-2">Is EMbot available on all plans?</h4>
              <p className="text-gray-400 text-sm">
                EMbot AI assistant is only available on Premium and Enterprise plans. Free users have access to all
                creation tools but without AI assistance.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h4 className="font-semibold mb-2">How do I change my payment method?</h4>
              <p className="text-gray-400 text-sm">
                You can switch between PayPal and MoneyGram at any time from your account settings. Changes take effect
                on your next billing cycle.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h4 className="font-semibold mb-2">Can I use the tool on multiple devices?</h4>
              <p className="text-gray-400 text-sm">
                Enterprise users can use the tool on up to 20 devices per account. Premium and Free users are limited to
                a single device.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
