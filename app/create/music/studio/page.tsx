"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { EmbotChat } from "@/components/embot-chat"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Volume2,
  Save,
  Download,
  ArrowLeft,
  Music,
  Mic,
  Piano,
  Drum,
  Guitar,
  Settings,
  Plus,
  Trash2,
  Copy,
  Upload,
  Headphones,
  AudioWaveformIcon as Waveform,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"

interface AudioTrack {
  id: number
  name: string
  instrument: string
  volume: number
  muted: boolean
  solo: boolean
  color: string
  audioBuffer?: AudioBuffer
  audioUrl?: string
  effects: {
    reverb: number
    delay: number
    distortion: number
    eq: { high: number; mid: number; low: number }
  }
}

interface LoopSample {
  id: string
  name: string
  category: string
  bpm: number
  duration: number
  url: string
  waveform: number[]
}

export default function MusicStudioPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(240)
  const [volume, setVolume] = useState([75])
  const [selectedTrack, setSelectedTrack] = useState(0)
  const [bpm, setBpm] = useState([120])
  const [showLoopLibrary, setShowLoopLibrary] = useState(false)
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const recordedChunksRef = useRef<Blob[]>([])

  const [tracks, setTracks] = useState<AudioTrack[]>([
    {
      id: 1,
      name: "Drums",
      instrument: "Drum Kit",
      volume: 80,
      muted: false,
      solo: false,
      color: "#ef4444",
      effects: { reverb: 20, delay: 0, distortion: 0, eq: { high: 0, mid: 0, low: 0 } },
    },
    {
      id: 2,
      name: "Bass",
      instrument: "Electric Bass",
      volume: 70,
      muted: false,
      solo: false,
      color: "#3b82f6",
      effects: { reverb: 10, delay: 0, distortion: 0, eq: { high: -2, mid: 0, low: 3 } },
    },
    {
      id: 3,
      name: "Piano",
      instrument: "Grand Piano",
      volume: 65,
      muted: false,
      solo: false,
      color: "#10b981",
      effects: { reverb: 30, delay: 0, distortion: 0, eq: { high: 2, mid: 0, low: 0 } },
    },
    {
      id: 4,
      name: "Lead Guitar",
      instrument: "Electric Guitar",
      volume: 75,
      muted: false,
      solo: false,
      color: "#f59e0b",
      effects: { reverb: 25, delay: 15, distortion: 20, eq: { high: 3, mid: 2, low: -1 } },
    },
  ])

  const loopSamples: LoopSample[] = [
    {
      id: "drum_1",
      name: "Hip Hop Beat",
      category: "Drums",
      bpm: 90,
      duration: 4,
      url: "/audio/loops/hiphop-beat.mp3",
      waveform: Array.from({ length: 100 }, () => Math.random() * 0.8),
    },
    {
      id: "drum_2",
      name: "Rock Drums",
      category: "Drums",
      bpm: 120,
      duration: 4,
      url: "/audio/loops/rock-drums.mp3",
      waveform: Array.from({ length: 100 }, () => Math.random() * 0.9),
    },
    {
      id: "bass_1",
      name: "Funky Bass",
      category: "Bass",
      bpm: 110,
      duration: 8,
      url: "/audio/loops/funky-bass.mp3",
      waveform: Array.from({ length: 100 }, () => Math.random() * 0.6),
    },
    {
      id: "piano_1",
      name: "Jazz Piano",
      category: "Piano",
      bpm: 100,
      duration: 8,
      url: "/audio/loops/jazz-piano.mp3",
      waveform: Array.from({ length: 100 }, () => Math.random() * 0.7),
    },
    {
      id: "guitar_1",
      name: "Acoustic Strum",
      category: "Guitar",
      bpm: 80,
      duration: 4,
      url: "/audio/loops/acoustic-strum.mp3",
      waveform: Array.from({ length: 100 }, () => Math.random() * 0.5),
    },
    {
      id: "synth_1",
      name: "Retro Synth",
      category: "Synth",
      bpm: 128,
      duration: 4,
      url: "/audio/loops/retro-synth.mp3",
      waveform: Array.from({ length: 100 }, () => Math.random() * 0.8),
    },
  ]

  // Initialize Web Audio API
  useEffect(() => {
    if (typeof window !== "undefined") {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    // Clear canvas with dark background
    ctx.fillStyle = "#111827"
    ctx.fillRect(0, 0, width, height)

    // Draw time grid
    ctx.strokeStyle = "#374151"
    ctx.lineWidth = 1
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, height)
      ctx.stroke()
    }

    // Draw waveform for each track
    tracks.forEach((track, index) => {
      const trackHeight = height / tracks.length
      const y = index * trackHeight

      // Track background
      ctx.fillStyle = track.muted ? "#1f2937" : "#374151"
      ctx.fillRect(0, y, width, trackHeight)

      // Track label background
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)"
      ctx.fillRect(0, y, 120, 30)

      // Track name
      ctx.fillStyle = "#ffffff"
      ctx.font = "12px Arial"
      ctx.fillText(track.name, 8, y + 20)

      if (!track.muted) {
        // Draw waveform
        ctx.strokeStyle = track.color
        ctx.lineWidth = 2
        ctx.beginPath()

        for (let x = 0; x < width; x += 2) {
          const progress = x / width
          const timeOffset = currentTime * 0.1
          const amplitude = Math.sin((progress * 20 + timeOffset) * Math.PI) * Math.random() * (trackHeight * 0.3)
          const waveY = y + trackHeight / 2 + amplitude

          if (x === 0) {
            ctx.moveTo(x, waveY)
          } else {
            ctx.lineTo(x, waveY)
          }
        }
        ctx.stroke()

        // Draw audio blocks/regions
        const blockWidth = 150
        const blockHeight = trackHeight * 0.6
        const blockY = y + (trackHeight - blockHeight) / 2

        for (let i = 0; i < 3; i++) {
          const blockX = i * 200 + 50
          if (blockX < width) {
            ctx.fillStyle = `${track.color}40`
            ctx.fillRect(blockX, blockY, blockWidth, blockHeight)
            ctx.strokeStyle = track.color
            ctx.lineWidth = 1
            ctx.strokeRect(blockX, blockY, blockWidth, blockHeight)

            // Mini waveform inside block
            ctx.strokeStyle = track.color
            ctx.lineWidth = 1
            ctx.beginPath()
            for (let x = blockX; x < blockX + blockWidth; x += 3) {
              const miniAmplitude = Math.sin((x - blockX) * 0.1) * (blockHeight * 0.3)
              const miniY = blockY + blockHeight / 2 + miniAmplitude
              if (x === blockX) {
                ctx.moveTo(x, miniY)
              } else {
                ctx.lineTo(x, miniY)
              }
            }
            ctx.stroke()
          }
        }
      }

      // Track separator
      if (index < tracks.length - 1) {
        ctx.strokeStyle = "#4b5563"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, y + trackHeight)
        ctx.lineTo(width, y + trackHeight)
        ctx.stroke()
      }
    })

    // Draw playhead
    const playheadX = (currentTime / duration) * width
    ctx.strokeStyle = "#8b5cf6"
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(playheadX, 0)
    ctx.lineTo(playheadX, height)
    ctx.stroke()

    // Playhead handle
    ctx.fillStyle = "#8b5cf6"
    ctx.fillRect(playheadX - 5, 0, 10, 20)
  }, [currentTime, tracks, duration])

  // Animation loop for playback
  useEffect(() => {
    let animationFrame: number
    if (isPlaying) {
      const animate = () => {
        setCurrentTime((prev) => {
          const next = prev + 0.1
          return next >= duration ? 0 : next
        })
        animationFrame = requestAnimationFrame(animate)
      }
      animationFrame = requestAnimationFrame(animate)
    }
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isPlaying, duration])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const addTrack = () => {
    const newTrack: AudioTrack = {
      id: tracks.length + 1,
      name: `Track ${tracks.length + 1}`,
      instrument: "Audio Track",
      volume: 75,
      muted: false,
      solo: false,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`,
      effects: { reverb: 0, delay: 0, distortion: 0, eq: { high: 0, mid: 0, low: 0 } },
    }
    setTracks([...tracks, newTrack])
  }

  const deleteTrack = (trackId: number) => {
    if (tracks.length > 1) {
      setTracks(tracks.filter((t) => t.id !== trackId))
      if (selectedTrack >= tracks.length - 1) {
        setSelectedTrack(Math.max(0, tracks.length - 2))
      }
    }
  }

  const updateTrackEffect = (trackIndex: number, effect: string, value: number) => {
    setTracks((prevTracks) =>
      prevTracks.map((track, index) => {
        if (index === trackIndex) {
          if (effect.includes("eq.")) {
            const eqParam = effect.split(".")[1] as keyof typeof track.effects.eq
            return {
              ...track,
              effects: {
                ...track.effects,
                eq: { ...track.effects.eq, [eqParam]: value },
              },
            }
          } else {
            return {
              ...track,
              effects: { ...track.effects, [effect]: value },
            }
          }
        }
        return track
      }),
    )
  }

  const toggleMute = (trackIndex: number) => {
    setTracks((prevTracks) =>
      prevTracks.map((track, index) => (index === trackIndex ? { ...track, muted: !track.muted } : track)),
    )
  }

  const toggleSolo = (trackIndex: number) => {
    setTracks((prevTracks) =>
      prevTracks.map((track, index) => (index === trackIndex ? { ...track, solo: !track.solo } : track)),
    )
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      recordedChunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: "audio/wav" })
        const url = URL.createObjectURL(blob)

        // Add recorded audio to selected track
        setTracks((prevTracks) =>
          prevTracks.map((track, index) => (index === selectedTrack ? { ...track, audioUrl: url } : track)),
        )
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
    } catch (error) {
      console.error("Error starting recording:", error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("audio/")) {
      const url = URL.createObjectURL(file)
      setTracks((prevTracks) =>
        prevTracks.map((track, index) =>
          index === selectedTrack ? { ...track, audioUrl: url, name: file.name.split(".")[0] } : track,
        ),
      )
      setShowUploadDialog(false)
    }
  }

  const addLoopToTrack = (loop: LoopSample) => {
    setTracks((prevTracks) =>
      prevTracks.map((track, index) =>
        index === selectedTrack ? { ...track, audioUrl: loop.url, name: loop.name, instrument: loop.category } : track,
      ),
    )
    setShowLoopLibrary(false)
  }

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
                <Link href="/create/music">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <Music className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-semibold">My Track</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-white">
                <span className="text-sm">BPM:</span>
                <div className="w-16">
                  <Slider value={bpm} onValueChange={setBpm} min={60} max={200} step={1} />
                </div>
                <span className="text-sm font-mono w-8">{bpm[0]}</span>
              </div>
              <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button className="bg-green-600 hover:bg-green-700">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </header>

        {/* Main Studio */}
        <div className="flex-1 flex">
          {/* Left Sidebar - Instruments & Effects */}
          <aside className="w-80 bg-gray-800 border-r border-gray-700 p-4">
            <Tabs defaultValue="instruments" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-gray-700">
                <TabsTrigger value="instruments" className="data-[state=active]:bg-green-600 text-xs">
                  <Piano className="w-3 h-3 mr-1" />
                  Instruments
                </TabsTrigger>
                <TabsTrigger value="loops" className="data-[state=active]:bg-green-600 text-xs">
                  <Waveform className="w-3 h-3 mr-1" />
                  Loops
                </TabsTrigger>
                <TabsTrigger value="effects" className="data-[state=active]:bg-green-600 text-xs">
                  <Settings className="w-3 h-3 mr-1" />
                  Effects
                </TabsTrigger>
              </TabsList>

              <TabsContent value="instruments" className="mt-4">
                <div className="space-y-3">
                  <div className="text-sm font-semibold text-gray-300 mb-2">Virtual Instruments</div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-red-600/20 hover:border-red-500 bg-transparent justify-start"
                    >
                      <Drum className="w-4 h-4 mr-2" />
                      Drums
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-green-600/20 hover:border-green-500 bg-transparent justify-start"
                    >
                      <Piano className="w-4 h-4 mr-2" />
                      Piano
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-blue-600/20 hover:border-blue-500 bg-transparent justify-start"
                    >
                      <Guitar className="w-4 h-4 mr-2" />
                      Guitar
                    </Button>
                    <Button
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-purple-600/20 hover:border-purple-500 bg-transparent justify-start"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Synth
                    </Button>
                  </div>

                  <div className="text-sm font-semibold text-gray-300 mb-2 mt-4">Audio Tools</div>
                  <div className="space-y-2">
                    <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full border-gray-600 text-gray-300 hover:bg-blue-600/20 hover:border-blue-500 bg-transparent justify-start"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Audio
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-800 border-gray-700">
                        <DialogHeader>
                          <DialogTitle className="text-white">Upload Audio File</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Input
                            type="file"
                            accept="audio/*"
                            onChange={handleFileUpload}
                            className="bg-gray-700 border-gray-600 text-white"
                          />
                          <p className="text-gray-400 text-sm">Supported formats: MP3, WAV, FLAC, OGG</p>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button
                      variant="outline"
                      className="w-full border-gray-600 text-gray-300 hover:bg-red-600/20 hover:border-red-500 bg-transparent justify-start"
                      onClick={isRecording ? stopRecording : startRecording}
                    >
                      <Mic className="w-4 h-4 mr-2" />
                      {isRecording ? "Stop Recording" : "Record Audio"}
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="loops" className="mt-4">
                <ScrollArea className="h-96">
                  <div className="space-y-3">
                    {["Drums", "Bass", "Piano", "Guitar", "Synth"].map((category) => (
                      <div key={category}>
                        <div className="text-sm font-semibold text-gray-300 mb-2">{category}</div>
                        <div className="space-y-2">
                          {loopSamples
                            .filter((loop) => loop.category === category)
                            .map((loop) => (
                              <Card
                                key={loop.id}
                                className="bg-gray-700/50 border-gray-600 p-3 cursor-pointer hover:bg-gray-700/70 transition-colors"
                                onClick={() => addLoopToTrack(loop)}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="text-white text-sm font-medium">{loop.name}</h4>
                                  <span className="text-gray-400 text-xs">{loop.bpm} BPM</span>
                                </div>
                                <div className="h-8 bg-gray-800 rounded flex items-center px-2">
                                  <div className="flex items-center gap-1 w-full">
                                    {loop.waveform.slice(0, 20).map((amplitude, i) => (
                                      <div
                                        key={i}
                                        className="bg-green-500 w-1"
                                        style={{ height: `${amplitude * 20 + 2}px` }}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </Card>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="effects" className="mt-4">
                <ScrollArea className="h-96">
                  <div className="space-y-4">
                    <Card className="bg-gray-700/50 border-gray-600 p-4">
                      <h4 className="text-white font-semibold mb-3">Reverb</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Room Size</span>
                          <span className="text-white">{tracks[selectedTrack]?.effects.reverb}%</span>
                        </div>
                        <Slider
                          value={[tracks[selectedTrack]?.effects.reverb || 0]}
                          onValueChange={([value]) => updateTrackEffect(selectedTrack, "reverb", value)}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </Card>

                    <Card className="bg-gray-700/50 border-gray-600 p-4">
                      <h4 className="text-white font-semibold mb-3">Delay</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Amount</span>
                          <span className="text-white">{tracks[selectedTrack]?.effects.delay}%</span>
                        </div>
                        <Slider
                          value={[tracks[selectedTrack]?.effects.delay || 0]}
                          onValueChange={([value]) => updateTrackEffect(selectedTrack, "delay", value)}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </Card>

                    <Card className="bg-gray-700/50 border-gray-600 p-4">
                      <h4 className="text-white font-semibold mb-3">EQ</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">High</span>
                            <span className="text-white">{tracks[selectedTrack]?.effects.eq.high}dB</span>
                          </div>
                          <Slider
                            value={[tracks[selectedTrack]?.effects.eq.high + 12 || 12]}
                            onValueChange={([value]) => updateTrackEffect(selectedTrack, "eq.high", value - 12)}
                            max={24}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Mid</span>
                            <span className="text-white">{tracks[selectedTrack]?.effects.eq.mid}dB</span>
                          </div>
                          <Slider
                            value={[tracks[selectedTrack]?.effects.eq.mid + 12 || 12]}
                            onValueChange={([value]) => updateTrackEffect(selectedTrack, "eq.mid", value - 12)}
                            max={24}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Low</span>
                            <span className="text-white">{tracks[selectedTrack]?.effects.eq.low}dB</span>
                          </div>
                          <Slider
                            value={[tracks[selectedTrack]?.effects.eq.low + 12 || 12]}
                            onValueChange={([value]) => updateTrackEffect(selectedTrack, "eq.low", value - 12)}
                            max={24}
                            step={1}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </Card>

                    <Card className="bg-gray-700/50 border-gray-600 p-4">
                      <h4 className="text-white font-semibold mb-3">Distortion</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Drive</span>
                          <span className="text-white">{tracks[selectedTrack]?.effects.distortion}%</span>
                        </div>
                        <Slider
                          value={[tracks[selectedTrack]?.effects.distortion || 0]}
                          onValueChange={([value]) => updateTrackEffect(selectedTrack, "distortion", value)}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </Card>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </aside>

          {/* Main Timeline */}
          <div className="flex-1 flex flex-col">
            {/* Transport Controls */}
            <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentTime(0)}
                      className="text-gray-400 hover:text-white"
                    >
                      <SkipBack className="w-5 h-5" />
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="bg-green-600 hover:bg-green-700 w-12 h-12 rounded-full"
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsPlaying(false)}
                      className="text-gray-400 hover:text-white"
                    >
                      <Square className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentTime(duration)}
                      className="text-gray-400 hover:text-white"
                    >
                      <SkipForward className="w-5 h-5" />
                    </Button>
                  </div>

                  <Separator orientation="vertical" className="h-8 bg-gray-600" />

                  <div className="flex items-center gap-2 text-white">
                    <span className="text-sm font-mono">{formatTime(currentTime)}</span>
                    <span className="text-gray-400">/</span>
                    <span className="text-sm font-mono text-gray-400">{formatTime(duration)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-gray-400" />
                    <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-24" />
                    <span className="text-sm text-gray-400 w-8">{volume[0]}%</span>
                  </div>

                  <Button
                    variant="outline"
                    className={`border-gray-700 text-gray-300 bg-transparent ${isRecording ? "border-red-500 text-red-400" : ""}`}
                    onClick={isRecording ? stopRecording : startRecording}
                  >
                    <Mic className="w-4 h-4 mr-2" />
                    {isRecording ? "Stop" : "Record"}
                  </Button>

                  <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                    <Headphones className="w-4 h-4 mr-2" />
                    Monitor
                  </Button>
                </div>
              </div>
            </div>

            {/* Track List & Timeline */}
            <div className="flex-1 flex">
              {/* Track Controls */}
              <div className="w-64 bg-gray-800 border-r border-gray-700">
                <div className="p-4 border-b border-gray-700">
                  <Button className="w-full bg-green-600 hover:bg-green-700" onClick={addTrack}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Track
                  </Button>
                </div>
                <ScrollArea className="h-full">
                  <div className="space-y-1">
                    {tracks.map((track, index) => (
                      <div
                        key={track.id}
                        className={`p-4 border-b border-gray-700 cursor-pointer transition-colors ${
                          selectedTrack === index ? "bg-green-600/20" : "hover:bg-gray-700/50"
                        }`}
                        onClick={() => setSelectedTrack(index)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-medium truncate">{track.name}</h4>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-1">
                              <Copy className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-gray-400 hover:text-red-400 p-1"
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteTrack(track.id)
                              }}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-gray-400 text-xs mb-2 truncate">{track.instrument}</p>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`text-xs px-2 py-1 h-6 ${track.muted ? "bg-red-600/20 text-red-400" : "text-gray-400"}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleMute(index)
                            }}
                          >
                            M
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`text-xs px-2 py-1 h-6 ${track.solo ? "bg-yellow-600/20 text-yellow-400" : "text-gray-400"}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleSolo(index)
                            }}
                          >
                            S
                          </Button>
                          <Slider
                            value={[track.volume]}
                            onValueChange={([value]) => {
                              setTracks((prevTracks) =>
                                prevTracks.map((t, i) => (i === index ? { ...t, volume: value } : t)),
                              )
                            }}
                            max={100}
                            step={1}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              {/* Timeline Canvas */}
              <div className="flex-1 bg-gray-900 relative overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={1200}
                  height={600}
                  className="w-full h-full cursor-crosshair"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const x = e.clientX - rect.left
                    const newTime = (x / rect.width) * duration
                    setCurrentTime(newTime)
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <EmbotChat context="music" />
      </div>
    </AuthGuard>
  )
}
