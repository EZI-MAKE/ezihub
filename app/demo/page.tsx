"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, ArrowLeft, Play, Pause, Volume2, VolumeX } from "lucide-react"
import Link from "next/link"

export default function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(180) // 3 minute demo

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false)
            return duration
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, duration])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const demoSections = [
    { time: 0, title: "Welcome to EziMake HUB", description: "Introduction to the platform" },
    { time: 20, title: "Dashboard Overview", description: "Exploring the main creative hub" },
    { time: 40, title: "Web & Game Creation", description: "Code editor and live preview demo" },
    { time: 80, title: "Music Production Studio", description: "AI-powered music creation" },
    { time: 120, title: "Film Editing Interface", description: "Professional video editing tools" },
    { time: 160, title: "EMbot AI Assistant", description: "Your creative AI companion" },
  ]

  const getCurrentSection = () => {
    return demoSections.reverse().find((section) => currentTime >= section.time) || demoSections[0]
  }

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

      {/* Demo Video Section */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-serif font-bold text-white mb-4">EziMake HUB Demo</h1>
            <p className="text-xl text-gray-400">
              Watch how our platform empowers creators with AI-powered tools for games, music, and films
            </p>
          </div>

          {/* Video Player */}
          <Card className="feature-panel p-8 mb-8">
            <div className="aspect-video bg-gray-800 rounded-xl relative overflow-hidden mb-6">
              {/* Simulated Video Content */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/50 to-green-900/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <Sparkles className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{getCurrentSection().title}</h3>
                  <p className="text-gray-300">{getCurrentSection().description}</p>
                </div>
              </div>

              {/* Simulated Cursor Movement */}
              {isPlaying && (
                <div
                  className="absolute w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all duration-1000"
                  style={{
                    left: `${20 + (currentTime % 30) * 2}%`,
                    top: `${30 + Math.sin(currentTime * 0.1) * 20}%`,
                  }}
                >
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-white/20 rounded-full animate-ping" />
                </div>
              )}

              {/* Play/Pause Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <Button
                    size="lg"
                    className="glow-button bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-xl"
                    onClick={() => setIsPlaying(true)}
                  >
                    <Play className="w-6 h-6 mr-2" />
                    Play Demo
                  </Button>
                </div>
              )}
            </div>

            {/* Video Controls */}
            <div className="space-y-4">
              {/* Progress Bar */}
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-violet-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-600 text-gray-300 hover:text-white bg-transparent"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-600 text-gray-300 hover:text-white bg-transparent"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                  <span className="text-gray-400 text-sm">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
                <div className="text-sm text-gray-400">🎵 Casual background music playing</div>
              </div>
            </div>
          </Card>

          {/* Demo Sections */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {demoSections.map((section, index) => (
              <Card
                key={index}
                className={`feature-panel p-6 cursor-pointer transition-all ${
                  currentTime >= section.time && currentTime < (demoSections[index + 1]?.time || duration)
                    ? "ring-2 ring-purple-500 bg-purple-900/20"
                    : ""
                }`}
                onClick={() => setCurrentTime(section.time)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="text-xs text-gray-500">{formatTime(section.time)}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{section.title}</h3>
                <p className="text-gray-400 text-sm">{section.description}</p>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <Card className="feature-panel p-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-white mb-4">Ready to Start Creating?</h2>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Join thousands of creators who are already building amazing games, music, and films with EziMake HUB.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="glow-button bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-xl"
                asChild
              >
                <Link href="/auth/signup">Start Creating Free</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 px-8 py-4 text-lg rounded-xl bg-transparent"
                asChild
              >
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
