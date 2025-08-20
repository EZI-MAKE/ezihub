import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Sparkles, ArrowLeft, Search, HelpCircle, User, Settings, Gamepad2, Music, Film, Bot } from "lucide-react"
import Link from "next/link"

export default function SupportPage() {
  const featuredArticles = [
    {
      title: "Getting Started with EziMake HUB",
      description: "Learn the basics of our creative platform and how to create your first project",
      category: "Getting Started",
    },
    {
      title: "Understanding Subscription Plans",
      description: "Compare Free, Premium, and Enterprise plans to find what works for you",
      category: "Billing & Plans",
    },
    {
      title: "EMbot AI Assistant Guide",
      description: "Master our AI assistant to enhance your creative workflow",
      category: "AI Features",
    },
    {
      title: "Usage Limits and Time Tracking",
      description: "How daily usage limits work and how to manage your creative time",
      category: "Account Management",
    },
    {
      title: "Exporting and Sharing Your Projects",
      description: "Learn how to export games, music, and films from EziMake HUB",
      category: "Projects",
    },
    {
      title: "Troubleshooting Common Issues",
      description: "Solutions to frequently encountered problems and error messages",
      category: "Technical Support",
    },
  ]

  const categories = [
    {
      title: "Account & Billing",
      icon: User,
      topics: [
        "Creating and managing your account",
        "Subscription plans and pricing",
        "Payment methods (PayPal, MoneyGram)",
        "Upgrading from guest mode",
        "Account security and password reset",
      ],
    },
    {
      title: "Creative Tools",
      icon: Gamepad2,
      topics: [
        "Web & Game Creation editor",
        "Music production studio",
        "Film editing interface",
        "Asset library management",
        "Project templates and examples",
      ],
    },
    {
      title: "AI Features",
      icon: Bot,
      topics: [
        "EMbot AI assistant capabilities",
        "AI-generated content guidelines",
        "Context-aware assistance",
        "AI collaboration best practices",
        "Limitations and troubleshooting",
      ],
    },
    {
      title: "Usage & Limits",
      icon: Settings,
      topics: [
        "Daily usage limits (3.5 hours for free users)",
        "Times up screen and cooldown period",
        "Feature restrictions by plan",
        "Guest mode limitations",
        "Premium benefits and access",
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white font-serif">EziMake HUB</span>
            </Link>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:text-white bg-transparent" asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">We're here to help.</h1>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for help articles, features, or common questions..."
                className="pl-12 py-4 text-lg bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-serif font-bold text-white mb-8 text-center">Featured Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article, index) => (
              <Card key={index} className="feature-panel p-6 hover:scale-105 transition-transform cursor-pointer">
                <div className="flex items-start gap-3 mb-3">
                  <HelpCircle className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{article.title}</h3>
                    <p className="text-gray-400 text-sm mb-3">{article.description}</p>
                    <span className="text-xs text-purple-400 font-medium">{article.category}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-serif font-bold text-white mb-8 text-center">Browse articles by category</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <Card key={index} className="feature-panel p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.topics.map((topic, topicIndex) => (
                    <li
                      key={topicIndex}
                      className="text-gray-300 hover:text-purple-400 cursor-pointer transition-colors"
                    >
                      • {topic}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Help */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <Card className="feature-panel p-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-white mb-6">Need More Help?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help you get the most out of EziMake HUB.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="glow-button bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-xl"
              >
                Contact Support
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 px-8 py-4 text-lg rounded-xl bg-transparent"
              >
                Community Forum
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* EziMake HUB Resources */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-serif font-bold text-white mb-8 text-center">EziMake HUB Resources</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="feature-panel p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-3">Game Development</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Code editor tutorials</li>
                <li>• Game templates library</li>
                <li>• Asset management guide</li>
                <li>• Publishing workflows</li>
              </ul>
            </Card>

            <Card className="feature-panel p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Music className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-3">Music Production</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Studio interface guide</li>
                <li>• AI music generation</li>
                <li>• Audio effects tutorials</li>
                <li>• Export and sharing</li>
              </ul>
            </Card>

            <Card className="feature-panel p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Film className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-3">Film Editing</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Video editor basics</li>
                <li>• AI scene detection</li>
                <li>• Color grading tools</li>
                <li>• Rendering options</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <Link href="/" className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white font-serif">EziMake HUB</span>
            </Link>
            <div className="flex items-center gap-6 text-gray-400 text-sm">
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <span>© 2024 EziMake HUB. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
