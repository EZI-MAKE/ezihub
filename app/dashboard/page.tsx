import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Gamepad2, Music, Film, Sparkles, Plus, Clock, Folder } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="text-center py-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Welcome to Your Creative Studio
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Choose your creation path and bring your ideas to life with AI-powered tools.
            </p>
          </div>

          {/* Creation Path Tiles */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Web & Game Creation */}
            <Link href="/create/web-game">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Gamepad2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Web & Game Creation</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Build immersive games and responsive websites with our intuitive code editor and live preview.
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 font-semibold mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">AI-Assisted Development</span>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Start Creating
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Music Production */}
            <Link href="/create/music">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Music className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Music Production</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Compose soundtracks, beats, and melodies with professional-grade tools and AI assistance.
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 font-semibold mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">AI Music Generation</span>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Start Composing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Film Editing */}
            <Link href="/create/film">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Film className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Film Editing</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Edit videos with intelligent scene detection, AI effects, and professional-grade tools.
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 font-semibold mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">AI Video Enhancement</span>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Start Editing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>
          </div>

          {/* Recent Projects */}
          
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
