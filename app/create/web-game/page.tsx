import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Code, Sparkles, Gamepad2, Globe, Zap } from "lucide-react"
import Link from "next/link"

export default function WebGameCreationPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Gamepad2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-white mb-4">Web & Game Creation</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Choose how you want to start building your next web application or game
            </p>
          </div>

          {/* Creation Options */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Create from Scratch */}
            <Link href="/create/web-game/editor?mode=scratch">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Create from Scratch</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Start with a blank canvas and build your project from the ground up with full creative control.
                </p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Start Coding
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Use Template */}
            <Link href="/create/web-game/templates">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Use Template</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Choose from our collection of professionally designed templates for games and websites.
                </p>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Browse Templates
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Co-Create with AI */}
            <Link href="/create/web-game/ai-prompt">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Co-Create with AI</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Describe your vision and let EMbot AI help you build it with intelligent code generation.
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 font-semibold mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">AI-Powered</span>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                  Start with AI
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-gray-400">Templates</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10k+</div>
              <div className="text-gray-400">Projects Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">99%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
