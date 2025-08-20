import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Music, Sparkles, Upload, Disc, Zap } from "lucide-react"
import Link from "next/link"

export default function MusicCreationPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Music className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-white mb-4">Music Production Studio</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Create professional soundtracks, beats, and melodies with AI-powered tools
            </p>
          </div>

          {/* Creation Options */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Create from Scratch */}
            <Link href="/create/music/studio?mode=scratch">
              <Card className="feature-panel p-6 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Music className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">Create from Scratch</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  Start with a blank canvas and compose your music from the ground up.
                </p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Start Composing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Use Loop Pack */}
            <Link href="/create/music/loops">
              <Card className="feature-panel p-6 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Disc className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">Use Loop Pack</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  Choose from our collection of professional loops and samples.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Browse Loops
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* AI Generated Music */}
            <Link href="/create/music/ai-generate">
              <Card className="feature-panel p-6 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">AI Generated</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  Let AI create unique music based on your preferences.
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 font-semibold mb-3">
                  <Sparkles className="w-3 h-3" />
                  <span className="text-xs">AI-Powered</span>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                  Generate Music
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Upload Audio */}
            <Link href="/create/music/upload">
              <Card className="feature-panel p-6 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">Upload Audio</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  Import existing audio files and enhance them with our tools.
                </p>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Upload Files
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>
          </div>

          {/* Features Overview */}
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">32</div>
              <div className="text-gray-400">Audio Tracks</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400">Instruments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100+</div>
              <div className="text-gray-400">Audio Effects</div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
