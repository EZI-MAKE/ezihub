import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight, Sparkles, Zap } from "lucide-react"
import Link from "next/link"

export default function AIPromptPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
              <Link href="/create/web-game">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">Co-Create with EMbot AI</h1>
              <p className="text-gray-400">Describe your vision and let AI help you build it</p>
            </div>
          </div>

          {/* AI Prompt Form */}
          <Card className="bg-gray-800/50 border-gray-700 p-8">
            <div className="space-y-6">
              {/* Project Type */}
              <div className="space-y-2">
                <Label htmlFor="projectType" className="text-white">
                  What do you want to create?
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="game">Game</SelectItem>
                    <SelectItem value="website">Website</SelectItem>
                    <SelectItem value="webapp">Web Application</SelectItem>
                    <SelectItem value="landing">Landing Page</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Project Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-white">
                  Describe your project
                </Label>
                <Textarea
                  id="description"
                  placeholder="e.g., A space shooter game where the player controls a spaceship and fights against alien invaders. The game should have power-ups, multiple levels, and a scoring system..."
                  rows={4}
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 resize-none"
                />
              </div>

              {/* Style/Theme */}
              <div className="space-y-2">
                <Label htmlFor="style" className="text-white">
                  Style & Theme
                </Label>
                <Input
                  id="style"
                  placeholder="e.g., Retro pixel art, Modern minimalist, Dark cyberpunk..."
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                />
              </div>

              {/* Target Platform */}
              <div className="space-y-2">
                <Label htmlFor="platform" className="text-white">
                  Target Platform
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="web">Web Browser</SelectItem>
                    <SelectItem value="mobile">Mobile</SelectItem>
                    <SelectItem value="desktop">Desktop</SelectItem>
                    <SelectItem value="all">All Platforms</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Core Features */}
              <div className="space-y-2">
                <Label htmlFor="features" className="text-white">
                  Core Features (Optional)
                </Label>
                <Textarea
                  id="features"
                  placeholder="e.g., User authentication, High scores, Multiplayer, Shopping cart, Contact form..."
                  rows={3}
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 resize-none"
                />
              </div>

              {/* AI Suggestions */}
              <Card className="bg-purple-900/20 border-purple-700/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-purple-400 font-semibold mb-2">EMbot Suggestions</h3>
                    <ul className="text-purple-300 text-sm space-y-1">
                      <li>• Be specific about the visual style and user experience</li>
                      <li>• Mention any specific technologies or frameworks you prefer</li>
                      <li>• Include details about target audience and use cases</li>
                      <li>• Describe the main user flow or gameplay mechanics</li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Generate Button */}
              <Button className="w-full glow-button bg-purple-600 hover:bg-purple-700 text-white py-4 text-lg" asChild>
                <Link href="/create/web-game/editor?mode=ai">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate with AI
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>

          {/* Example Projects */}
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-white">Example Prompts</h3>
            <div className="grid gap-4">
              <Card className="bg-gray-800/30 border-gray-700 p-4 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <h4 className="text-white font-semibold mb-2">Space Shooter Game</h4>
                <p className="text-gray-400 text-sm">
                  "Create a retro-style space shooter where players control a spaceship, fight aliens, collect
                  power-ups, and progress through increasingly difficult levels."
                </p>
              </Card>
              <Card className="bg-gray-800/30 border-gray-700 p-4 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <h4 className="text-white font-semibold mb-2">Portfolio Website</h4>
                <p className="text-gray-400 text-sm">
                  "Build a modern, minimalist portfolio website for a graphic designer with project galleries, about
                  section, and contact form. Dark theme with purple accents."
                </p>
              </Card>
              <Card className="bg-gray-800/30 border-gray-700 p-4 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <h4 className="text-white font-semibold mb-2">Task Management App</h4>
                <p className="text-gray-400 text-sm">
                  "Create a productivity web app for managing tasks and projects with drag-and-drop functionality, due
                  dates, and team collaboration features."
                </p>
              </Card>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
