import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, ArrowLeft, Gamepad2, Globe, Smartphone } from "lucide-react"
import Link from "next/link"

export default function TemplatesPage() {
  const gameTemplates = [
    {
      title: "Space Shooter",
      description: "Classic arcade-style space shooter with enemies and power-ups",
      image: "/space-shooter-screenshot.png",
      category: "Arcade",
      difficulty: "Beginner",
    },
    {
      title: "Platformer Adventure",
      description: "Side-scrolling platformer with collectibles and obstacles",
      image: "/platformer-screenshot.png",
      category: "Platform",
      difficulty: "Intermediate",
    },
    {
      title: "Puzzle Match",
      description: "Match-3 puzzle game with colorful gems and special effects",
      image: "/puzzle-match-game.png",
      category: "Puzzle",
      difficulty: "Beginner",
    },
  ]

  const webTemplates = [
    {
      title: "Portfolio Website",
      description: "Modern portfolio template for showcasing your work",
      image: "/modern-portfolio-website.png",
      category: "Portfolio",
      difficulty: "Beginner",
    },
    {
      title: "E-commerce Store",
      description: "Full-featured online store with shopping cart and checkout",
      image: "/ecommerce-website-template.png",
      category: "E-commerce",
      difficulty: "Advanced",
    },
    {
      title: "Landing Page",
      description: "High-converting landing page for products or services",
      image: "/landing-page-template.png",
      category: "Marketing",
      difficulty: "Beginner",
    },
  ]

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
              <Link href="/create/web-game">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">Choose a Template</h1>
              <p className="text-gray-400">Start with a professionally designed template</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search templates..."
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
              />
            </div>
            <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Template Categories */}
          <Tabs defaultValue="games" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="games" className="data-[state=active]:bg-purple-600">
                <Gamepad2 className="w-4 h-4 mr-2" />
                Games
              </TabsTrigger>
              <TabsTrigger value="websites" className="data-[state=active]:bg-purple-600">
                <Globe className="w-4 h-4 mr-2" />
                Websites
              </TabsTrigger>
              <TabsTrigger value="mobile" className="data-[state=active]:bg-purple-600">
                <Smartphone className="w-4 h-4 mr-2" />
                Mobile Apps
              </TabsTrigger>
            </TabsList>

            <TabsContent value="games" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gameTemplates.map((template, index) => (
                  <Card
                    key={index}
                    className="bg-gray-800/50 border-gray-700 overflow-hidden group hover:bg-gray-800/70 transition-colors"
                  >
                    <div className="aspect-video bg-gray-700 relative overflow-hidden">
                      <img
                        src={template.image || "/placeholder.svg"}
                        alt={template.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-3 right-3">
                        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                          {template.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{template.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{template.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-gray-500">Difficulty: {template.difficulty}</span>
                      </div>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                        <Link
                          href={`/create/web-game/editor?template=${template.title.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          Use Template
                        </Link>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="websites" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {webTemplates.map((template, index) => (
                  <Card
                    key={index}
                    className="bg-gray-800/50 border-gray-700 overflow-hidden group hover:bg-gray-800/70 transition-colors"
                  >
                    <div className="aspect-video bg-gray-700 relative overflow-hidden">
                      <img
                        src={template.image || "/placeholder.svg"}
                        alt={template.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-3 right-3">
                        <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                          {template.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{template.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{template.description}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-gray-500">Difficulty: {template.difficulty}</span>
                      </div>
                      <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
                        <Link
                          href={`/create/web-game/editor?template=${template.title.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          Use Template
                        </Link>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="mobile" className="mt-6">
              <div className="text-center py-12">
                <Smartphone className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Mobile Templates Coming Soon</h3>
                <p className="text-gray-400 mb-6">We're working on mobile app templates for you</p>
                <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                  Get Notified
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
