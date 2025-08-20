import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Film, Sparkles, Upload, Edit, Zap } from "lucide-react"
import Link from "next/link"

export default function FilmCreationPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Film className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-white mb-4">Film Creation & Editing</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Create cinematic videos with intelligent editing tools and AI-powered effects
            </p>
          </div>

          {/* Creation Options */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* AI Generated Short Film */}
            <Link href="/create/film/ai-generate">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">AI Generated Film</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Create complete short films from text prompts with AI-generated visuals and narration.
                </p>
                <div className="flex items-center justify-center gap-2 text-purple-400 font-semibold mb-4">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">AI-Powered</span>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                  Generate Film
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Manual Video Editing */}
            <Link href="/create/film/editor?mode=manual">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Edit className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Manual Editing</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Professional video editing with full control over cuts, transitions, and effects.
                </p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  Start Editing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>

            {/* Upload & Edit */}
            <Link href="/create/film/upload">
              <Card className="feature-panel p-8 text-center group cursor-pointer h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">Upload & Edit</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Import your existing footage and enhance it with our professional editing tools.
                </p>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Upload Video
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            </Link>
          </div>

          {/* Features Overview */}
          <div className="grid md:grid-cols-4 gap-6 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">4K</div>
              <div className="text-gray-400">Max Resolution</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">60fps</div>
              <div className="text-gray-400">Frame Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-gray-400">Transitions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">AI</div>
              <div className="text-gray-400">Smart Tools</div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
