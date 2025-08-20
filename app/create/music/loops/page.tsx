"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, ArrowLeft, Play, Pause, Download, Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function LoopsPage() {
  const [playingLoop, setPlayingLoop] = useState<number | null>(null)

  const loopPacks = {
    drums: [
      { id: 1, name: "Hip Hop Drums 1", bpm: 90, duration: "0:04", genre: "Hip Hop" },
      { id: 2, name: "Rock Drums Heavy", bpm: 120, duration: "0:08", genre: "Rock" },
      { id: 3, name: "Electronic Beat", bpm: 128, duration: "0:04", genre: "Electronic" },
      { id: 4, name: "Jazz Brush Kit", bpm: 110, duration: "0:06", genre: "Jazz" },
    ],
    bass: [
      { id: 5, name: "Funky Bass Line", bpm: 100, duration: "0:08", genre: "Funk" },
      { id: 6, name: "Deep House Bass", bpm: 125, duration: "0:04", genre: "House" },
      { id: 7, name: "Rock Bass Riff", bpm: 140, duration: "0:06", genre: "Rock" },
      { id: 8, name: "Synth Bass Wobble", bpm: 140, duration: "0:04", genre: "Dubstep" },
    ],
    melody: [
      { id: 9, name: "Piano Melody Sad", bpm: 80, duration: "0:12", genre: "Ambient" },
      { id: 10, name: "Guitar Riff Clean", bpm: 120, duration: "0:08", genre: "Rock" },
      { id: 11, name: "Synth Lead Bright", bpm: 130, duration: "0:06", genre: "Electronic" },
      { id: 12, name: "Strings Emotional", bpm: 70, duration: "0:16", genre: "Cinematic" },
    ],
  }

  const handlePlayPause = (loopId: number) => {
    if (playingLoop === loopId) {
      setPlayingLoop(null)
    } else {
      setPlayingLoop(loopId)
      // In a real app, this would trigger audio playback
      setTimeout(() => setPlayingLoop(null), 3000) // Auto-stop after 3 seconds for demo
    }
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
              <Link href="/create/music">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">Loop Library</h1>
              <p className="text-gray-400">Browse and use professional loops and samples</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search loops..."
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
              />
            </div>
            <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filter by Genre
            </Button>
          </div>

          {/* Loop Categories */}
          <Tabs defaultValue="drums" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="drums" className="data-[state=active]:bg-green-600">
                Drums
              </TabsTrigger>
              <TabsTrigger value="bass" className="data-[state=active]:bg-green-600">
                Bass
              </TabsTrigger>
              <TabsTrigger value="melody" className="data-[state=active]:bg-green-600">
                Melody
              </TabsTrigger>
              <TabsTrigger value="fx" className="data-[state=active]:bg-green-600">
                FX & Vocals
              </TabsTrigger>
            </TabsList>

            {Object.entries(loopPacks).map(([category, loops]) => (
              <TabsContent key={category} value={category} className="mt-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {loops.map((loop) => (
                    <Card
                      key={loop.id}
                      className="bg-gray-800/50 border-gray-700 p-4 hover:bg-gray-800/70 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-white font-semibold">{loop.name}</h3>
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">{loop.genre}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                        <span>{loop.bpm} BPM</span>
                        <span>{loop.duration}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => handlePlayPause(loop.id)}
                          className={`flex-1 ${
                            playingLoop === loop.id ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {playingLoop === loop.id ? (
                            <Pause className="w-4 h-4 mr-2" />
                          ) : (
                            <Play className="w-4 h-4 mr-2" />
                          )}
                          {playingLoop === loop.id ? "Stop" : "Play"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}

            <TabsContent value="fx" className="mt-6">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">FX & Vocals Coming Soon</h3>
                <p className="text-gray-400 mb-6">We're adding sound effects and vocal samples</p>
                <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                  Get Notified
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {/* Quick Actions */}
          <Card className="bg-gray-800/30 border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-semibold mb-2">Ready to start creating?</h3>
                <p className="text-gray-400 text-sm">Add your selected loops to a new project and start composing</p>
              </div>
              <Button className="bg-green-600 hover:bg-green-700" asChild>
                <Link href="/create/music/studio?mode=loops">
                  Open Studio
                  <Plus className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
