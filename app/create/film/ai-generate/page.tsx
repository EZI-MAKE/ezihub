import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight, Sparkles, Zap, Film } from "lucide-react"
import Link from "next/link"

export default function AIFilmGeneratePage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
              <Link href="/create/film">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">AI Film Generation</h1>
              <p className="text-gray-400">Create complete short films from your script or prompt</p>
            </div>
          </div>

          {/* AI Generation Form */}
          <Card className="bg-gray-800/50 border-gray-700 p-8">
            <div className="space-y-6">
              {/* Script/Prompt */}
              <div className="space-y-2">
                <Label htmlFor="script" className="text-white">
                  Script or Story Prompt
                </Label>
                <Textarea
                  id="script"
                  placeholder="e.g., A sci-fi chase scene in a neon city where a detective pursues a mysterious figure through crowded streets and dark alleys. The atmosphere is tense with rain reflecting the neon lights..."
                  rows={6}
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 resize-none"
                />
              </div>

              {/* Visual Style */}
              <div className="space-y-2">
                <Label htmlFor="style" className="text-white">
                  Visual Style
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select visual style" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="cinematic">Cinematic</SelectItem>
                    <SelectItem value="cartoon">Cartoon/Animated</SelectItem>
                    <SelectItem value="realistic">Photorealistic</SelectItem>
                    <SelectItem value="noir">Film Noir</SelectItem>
                    <SelectItem value="cyberpunk">Cyberpunk</SelectItem>
                    <SelectItem value="vintage">Vintage</SelectItem>
                    <SelectItem value="documentary">Documentary</SelectItem>
                    <SelectItem value="abstract">Abstract/Artistic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <Label htmlFor="duration" className="text-white">
                  Duration
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="15">15 seconds</SelectItem>
                    <SelectItem value="30">30 seconds</SelectItem>
                    <SelectItem value="60">1 minute</SelectItem>
                    <SelectItem value="120">2 minutes</SelectItem>
                    <SelectItem value="300">5 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Mood/Tone */}
              <div className="space-y-2">
                <Label htmlFor="mood" className="text-white">
                  Mood & Tone
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select mood" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="dramatic">Dramatic</SelectItem>
                    <SelectItem value="suspenseful">Suspenseful</SelectItem>
                    <SelectItem value="comedic">Comedic</SelectItem>
                    <SelectItem value="romantic">Romantic</SelectItem>
                    <SelectItem value="action">Action-packed</SelectItem>
                    <SelectItem value="peaceful">Peaceful</SelectItem>
                    <SelectItem value="mysterious">Mysterious</SelectItem>
                    <SelectItem value="inspirational">Inspirational</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Voice & Audio */}
              <div className="space-y-2">
                <Label htmlFor="voice" className="text-white">
                  Narration Voice (Optional)
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select voice type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="none">No Narration</SelectItem>
                    <SelectItem value="male-deep">Male - Deep</SelectItem>
                    <SelectItem value="male-warm">Male - Warm</SelectItem>
                    <SelectItem value="female-soft">Female - Soft</SelectItem>
                    <SelectItem value="female-strong">Female - Strong</SelectItem>
                    <SelectItem value="child">Child Voice</SelectItem>
                    <SelectItem value="elderly">Elderly Voice</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Background Music */}
              <div className="space-y-2">
                <Label htmlFor="music" className="text-white">
                  Background Music
                </Label>
                <Input
                  id="music"
                  placeholder="e.g., Epic orchestral, Ambient electronic, Jazz piano..."
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                />
              </div>

              {/* AI Tips */}
              <Card className="bg-purple-900/20 border-purple-700/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-purple-400 font-semibold mb-2">EMbot Film Tips</h3>
                    <ul className="text-purple-300 text-sm space-y-1">
                      <li>• Include specific details about characters, settings, and actions</li>
                      <li>• Describe the emotional journey you want the audience to experience</li>
                      <li>• Mention specific camera angles or shots if you have preferences</li>
                      <li>• Consider the pacing - fast cuts for action, slow for contemplation</li>
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Generate Button */}
              <Button className="w-full glow-button bg-red-600 hover:bg-red-700 text-white py-4 text-lg" asChild>
                <Link href="/create/film/editor?mode=ai">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Film
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>

          {/* Example Prompts */}
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-white">Example Film Ideas</h3>
            <div className="grid gap-4">
              <Card className="bg-gray-800/30 border-gray-700 p-4 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Film className="w-5 h-5 text-red-400" />
                  <h4 className="text-white font-semibold">Product Demo Video</h4>
                </div>
                <p className="text-gray-400 text-sm">
                  "Create a sleek product demonstration showing a new smartphone. Focus on the elegant design, key
                  features, and user interface. Modern, clean aesthetic with smooth transitions."
                </p>
              </Card>
              <Card className="bg-gray-800/30 border-gray-700 p-4 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Film className="w-5 h-5 text-blue-400" />
                  <h4 className="text-white font-semibold">Travel Montage</h4>
                </div>
                <p className="text-gray-400 text-sm">
                  "A dreamy travel montage through Tokyo at night. Neon lights, busy streets, quiet temples, and street
                  food. Capture the contrast between modern and traditional Japan."
                </p>
              </Card>
              <Card className="bg-gray-800/30 border-gray-700 p-4 cursor-pointer hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Film className="w-5 h-5 text-green-400" />
                  <h4 className="text-white font-semibold">Abstract Art Piece</h4>
                </div>
                <p className="text-gray-400 text-sm">
                  "An abstract visual journey representing the creative process. Flowing colors, geometric shapes
                  transforming, and light patterns. Accompanied by ambient electronic music."
                </p>
              </Card>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
