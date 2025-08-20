"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EmbotChat } from "@/components/embot-chat"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Play,
  Pause,
  Volume2,
  Save,
  Download,
  ArrowLeft,
  Film,
  Upload,
  Type,
  Layers,
  Zap,
  Plus,
  Copy,
  Trash2,
  Music,
  ImageIcon,
  Square,
  Circle,
  Triangle,
  Star,
  Heart,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"

interface VideoLayer {
  id: number
  name: string
  type: "video" | "audio" | "text" | "image" | "shape"
  duration: number
  start: number
  color: string
  content?: string
  properties: {
    volume?: number
    opacity?: number
    x?: number
    y?: number
    width?: number
    height?: number
    fontSize?: number
    fontFamily?: string
    textColor?: string
    backgroundColor?: string
    borderRadius?: number
    rotation?: number
    brightness?: number
    contrast?: number
    saturation?: number
    blur?: number
  }
  transition?: {
    type: string
    duration: number
  }
  effects: string[]
}

interface Transition {
  id: string
  name: string
  duration: number
  preview: string
}

export default function FilmEditorPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(120)
  const [volume, setVolume] = useState([75])
  const [selectedLayer, setSelectedLayer] = useState(0)
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)
  const [isExporting, setIsExporting] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const previewRef = useRef<HTMLVideoElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [layers, setLayers] = useState<VideoLayer[]>([
    {
      id: 1,
      name: "Main Video",
      type: "video",
      duration: 45,
      start: 0,
      color: "#ef4444",
      properties: { volume: 80, opacity: 100, brightness: 0, contrast: 0, saturation: 0, blur: 0 },
      transition: { type: "fade", duration: 1 },
      effects: [],
    },
    {
      id: 2,
      name: "B-Roll",
      type: "video",
      duration: 30,
      start: 40,
      color: "#3b82f6",
      properties: { volume: 60, opacity: 100, brightness: 0, contrast: 0, saturation: 0, blur: 0 },
      transition: { type: "slide", duration: 0.5 },
      effects: [],
    },
    {
      id: 3,
      name: "Background Music",
      type: "audio",
      duration: 120,
      start: 0,
      color: "#10b981",
      properties: { volume: 40 },
      effects: ["fade-in", "fade-out"],
    },
    {
      id: 4,
      name: "Title Text",
      type: "text",
      duration: 15,
      start: 10,
      color: "#f59e0b",
      content: "Welcome to EziMake HUB",
      properties: {
        fontSize: 48,
        fontFamily: "Arial Black",
        textColor: "#ffffff",
        backgroundColor: "transparent",
        x: 50,
        y: 50,
        opacity: 100,
      },
      effects: ["fade-in", "fade-out"],
    },
  ])

  const transitions: Transition[] = [
    { id: "fade", name: "Fade", duration: 1, preview: "⚫→⚪" },
    { id: "slide-left", name: "Slide Left", duration: 0.5, preview: "←" },
    { id: "slide-right", name: "Slide Right", duration: 0.5, preview: "→" },
    { id: "slide-up", name: "Slide Up", duration: 0.5, preview: "↑" },
    { id: "slide-down", name: "Slide Down", duration: 0.5, preview: "↓" },
    { id: "zoom-in", name: "Zoom In", duration: 0.8, preview: "🔍+" },
    { id: "zoom-out", name: "Zoom Out", duration: 0.8, preview: "🔍-" },
    { id: "wipe-left", name: "Wipe Left", duration: 0.7, preview: "▬" },
    { id: "wipe-right", name: "Wipe Right", duration: 0.7, preview: "▬" },
    { id: "circle-in", name: "Circle In", duration: 1, preview: "●" },
    { id: "circle-out", name: "Circle Out", duration: 1, preview: "○" },
    { id: "dissolve", name: "Dissolve", duration: 1.2, preview: "∴" },
  ]

  const textStyles = [
    { name: "Title", fontSize: 48, fontFamily: "Arial Black", textColor: "#ffffff" },
    { name: "Subtitle", fontSize: 32, fontFamily: "Arial", textColor: "#cccccc" },
    { name: "Caption", fontSize: 24, fontFamily: "Arial", textColor: "#ffffff" },
    { name: "Credits", fontSize: 18, fontFamily: "Arial", textColor: "#999999" },
    { name: "Headline", fontSize: 56, fontFamily: "Impact", textColor: "#ff0000" },
    { name: "Quote", fontSize: 28, fontFamily: "Georgia", textColor: "#ffffff" },
  ]

  const shapes = [
    { name: "Rectangle", icon: Square, color: "#ffffff" },
    { name: "Circle", icon: Circle, color: "#ffffff" },
    { name: "Triangle", icon: Triangle, color: "#ffffff" },
    { name: "Star", icon: Star, color: "#ffff00" },
    { name: "Heart", icon: Heart, color: "#ff0000" },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    // Clear canvas
    ctx.fillStyle = "#111827"
    ctx.fillRect(0, 0, width, height)

    // Draw time grid
    ctx.strokeStyle = "#374151"
    ctx.lineWidth = 1
    for (let i = 0; i < width; i += 60) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, height)
      ctx.stroke()
    }

    // Draw time markers
    ctx.fillStyle = "#9ca3af"
    ctx.font = "10px Arial"
    for (let i = 0; i <= duration; i += 10) {
      const x = (i / duration) * width
      ctx.fillText(`${i}s`, x + 2, 12)
    }

    // Draw timeline tracks
    layers.forEach((layer, index) => {
      const trackHeight = (height - 20) / layers.length
      const y = 20 + index * trackHeight
      const startX = (layer.start / duration) * width
      const layerWidth = (layer.duration / duration) * width

      // Track background
      ctx.fillStyle = selectedLayer === index ? "#374151" : "#1f2937"
      ctx.fillRect(0, y, width, trackHeight)

      // Layer content block
      ctx.fillStyle = layer.color + "80"
      ctx.fillRect(startX, y + 2, layerWidth, trackHeight - 4)

      // Layer border
      ctx.strokeStyle = layer.color
      ctx.lineWidth = 2
      ctx.strokeRect(startX, y + 2, layerWidth, trackHeight - 4)

      // Layer content preview
      if (layer.type === "video" || layer.type === "image") {
        // Draw thumbnail placeholder
        ctx.fillStyle = layer.color + "40"
        for (let x = startX + 5; x < startX + layerWidth - 5; x += 15) {
          ctx.fillRect(x, y + 8, 10, trackHeight - 16)
        }
      } else if (layer.type === "audio") {
        // Draw waveform
        ctx.strokeStyle = layer.color
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let x = startX; x < startX + layerWidth; x += 2) {
          const amplitude = Math.sin((x - startX) * 0.1) * (trackHeight * 0.2)
          const waveY = y + trackHeight / 2 + amplitude
          if (x === startX) {
            ctx.moveTo(x, waveY)
          } else {
            ctx.lineTo(x, waveY)
          }
        }
        ctx.stroke()
      } else if (layer.type === "text") {
        // Draw text indicator
        ctx.fillStyle = "#ffffff"
        ctx.font = "12px Arial"
        ctx.fillText("T", startX + 5, y + trackHeight / 2 + 4)
      }

      // Layer name
      ctx.fillStyle = "#ffffff"
      ctx.font = "11px Arial"
      const textWidth = ctx.measureText(layer.name).width
      if (textWidth < layerWidth - 10) {
        ctx.fillText(layer.name, startX + 5, y + trackHeight - 5)
      }

      // Transition indicators
      if (layer.transition) {
        ctx.fillStyle = "#8b5cf6"
        ctx.fillRect(startX - 5, y + 2, 5, trackHeight - 4)
        ctx.fillRect(startX + layerWidth, y + 2, 5, trackHeight - 4)
      }

      // Track separator
      if (index < layers.length - 1) {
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
    ctx.fillRect(playheadX - 6, 0, 12, 15)
  }, [currentTime, layers, duration, selectedLayer])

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

  const addLayer = (type: VideoLayer["type"]) => {
    const newLayer: VideoLayer = {
      id: layers.length + 1,
      name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${layers.length + 1}`,
      type,
      duration: type === "audio" ? 60 : 10,
      start: currentTime,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`,
      properties: {
        volume: type === "audio" ? 75 : undefined,
        opacity: 100,
        fontSize: type === "text" ? 32 : undefined,
        fontFamily: type === "text" ? "Arial" : undefined,
        textColor: type === "text" ? "#ffffff" : undefined,
        backgroundColor: type === "text" ? "transparent" : undefined,
        x: type === "text" ? 50 : undefined,
        y: type === "text" ? 50 : undefined,
        brightness: 0,
        contrast: 0,
        saturation: 0,
        blur: 0,
      },
      effects: [],
    }

    if (type === "text") {
      newLayer.content = "New Text"
    }

    setLayers([...layers, newLayer])
  }

  const deleteLayer = (layerId: number) => {
    if (layers.length > 1) {
      setLayers(layers.filter((l) => l.id !== layerId))
      if (selectedLayer >= layers.length - 1) {
        setSelectedLayer(Math.max(0, layers.length - 2))
      }
    }
  }

  const duplicateLayer = (layerId: number) => {
    const layer = layers.find((l) => l.id === layerId)
    if (layer) {
      const newLayer = {
        ...layer,
        id: Math.max(...layers.map((l) => l.id)) + 1,
        name: `${layer.name} Copy`,
        start: layer.start + layer.duration,
      }
      setLayers([...layers, newLayer])
    }
  }

  const updateLayerProperty = (layerId: number, property: string, value: any) => {
    setLayers((prevLayers) =>
      prevLayers.map((layer) =>
        layer.id === layerId ? { ...layer, properties: { ...layer.properties, [property]: value } } : layer,
      ),
    )
  }

  const updateLayerContent = (layerId: number, content: string) => {
    setLayers((prevLayers) => prevLayers.map((layer) => (layer.id === layerId ? { ...layer, content } : layer)))
  }

  const applyTransition = (layerId: number, transitionId: string) => {
    const transition = transitions.find((t) => t.id === transitionId)
    if (transition) {
      setLayers((prevLayers) =>
        prevLayers.map((layer) =>
          layer.id === layerId
            ? { ...layer, transition: { type: transitionId, duration: transition.duration } }
            : layer,
        ),
      )
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      Array.from(files).forEach((file) => {
        const isVideo = file.type.startsWith("video/")
        const isAudio = file.type.startsWith("audio/")
        const isImage = file.type.startsWith("image/")

        if (isVideo || isAudio || isImage) {
          const url = URL.createObjectURL(file)
          const newLayer: VideoLayer = {
            id: Math.max(...layers.map((l) => l.id)) + 1,
            name: file.name.split(".")[0],
            type: isVideo ? "video" : isAudio ? "audio" : "image",
            duration: isImage ? 10 : 30, // Default durations
            start: currentTime,
            color: `hsl(${Math.random() * 360}, 70%, 50%)`,
            properties: {
              volume: isAudio ? 75 : isVideo ? 80 : undefined,
              opacity: 100,
              brightness: 0,
              contrast: 0,
              saturation: 0,
              blur: 0,
            },
            effects: [],
          }
          setLayers((prev) => [...prev, newLayer])
        }
      })
      setShowUploadDialog(false)
    }
  }

  const exportVideo = async () => {
    setIsExporting(true)
    setExportProgress(0)

    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsExporting(false)
          setShowExportDialog(false)
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  const currentLayer = layers[selectedLayer]

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
                <Link href="/create/film">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Film className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-semibold">Film Editor</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                <Save className="w-4 h-4 mr-2" />
                Save Project
              </Button>
              <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-red-600 hover:bg-red-700">
                    <Download className="w-4 h-4 mr-2" />
                    Export Video
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-800 border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-white">Export Video</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-400 text-sm">Resolution</label>
                        <Select defaultValue="1080p">
                          <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-700 border-gray-600">
                            <SelectItem value="4k">4K (3840x2160)</SelectItem>
                            <SelectItem value="1080p">1080p (1920x1080)</SelectItem>
                            <SelectItem value="720p">720p (1280x720)</SelectItem>
                            <SelectItem value="480p">480p (854x480)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-gray-400 text-sm">Format</label>
                        <Select defaultValue="mp4">
                          <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-700 border-gray-600">
                            <SelectItem value="mp4">MP4</SelectItem>
                            <SelectItem value="mov">MOV</SelectItem>
                            <SelectItem value="avi">AVI</SelectItem>
                            <SelectItem value="gif">GIF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    {isExporting && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Exporting...</span>
                          <span className="text-white">{exportProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-red-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${exportProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <Button onClick={exportVideo} disabled={isExporting} className="w-full bg-red-600 hover:bg-red-700">
                      {isExporting ? "Exporting..." : "Start Export"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        {/* Main Editor */}
        <div className="flex-1 flex">
          {/* Left Sidebar */}
          <aside className="w-80 bg-gray-800 border-r border-gray-700 p-4">
            <Tabs defaultValue="media" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-gray-700 text-xs">
                <TabsTrigger value="media" className="data-[state=active]:bg-red-600">
                  <Upload className="w-3 h-3 mr-1" />
                  Media
                </TabsTrigger>
                <TabsTrigger value="effects" className="data-[state=active]:bg-red-600">
                  <Zap className="w-3 h-3 mr-1" />
                  Effects
                </TabsTrigger>
                <TabsTrigger value="text" className="data-[state=active]:bg-red-600">
                  <Type className="w-3 h-3 mr-1" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="shapes" className="data-[state=active]:bg-red-600">
                  <Square className="w-3 h-3 mr-1" />
                  Shapes
                </TabsTrigger>
              </TabsList>

              <TabsContent value="media" className="mt-4">
                <div className="space-y-4">
                  <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-red-600 hover:bg-red-700">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Media
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-gray-800 border-gray-700">
                      <DialogHeader>
                        <DialogTitle className="text-white">Upload Media Files</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="video/*,audio/*,image/*"
                          onChange={handleFileUpload}
                          className="bg-gray-700 border-gray-600 text-white"
                        />
                        <p className="text-gray-400 text-sm">
                          Supported formats: MP4, MOV, AVI, MP3, WAV, JPG, PNG, GIF
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <div className="space-y-2">
                    <h4 className="text-white font-semibold">Quick Add</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-red-600/20 bg-transparent"
                        onClick={() => addLayer("video")}
                      >
                        <Film className="w-4 h-4 mr-1" />
                        Video
                      </Button>
                      <Button
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-red-600/20 bg-transparent"
                        onClick={() => addLayer("audio")}
                      >
                        <Music className="w-4 h-4 mr-1" />
                        Audio
                      </Button>
                      <Button
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-red-600/20 bg-transparent"
                        onClick={() => addLayer("image")}
                      >
                        <ImageIcon className="w-4 h-4 mr-1" />
                        Image
                      </Button>
                      <Button
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-red-600/20 bg-transparent"
                        onClick={() => addLayer("text")}
                      >
                        <Type className="w-4 h-4 mr-1" />
                        Text
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="effects" className="mt-4">
                <ScrollArea className="h-96">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-white font-semibold">Transitions</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {transitions.map((transition) => (
                          <Button
                            key={transition.id}
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-red-600/20 hover:border-red-500 bg-transparent text-xs p-2 h-auto flex flex-col"
                            onClick={() => currentLayer && applyTransition(currentLayer.id, transition.id)}
                          >
                            <span className="text-lg mb-1">{transition.preview}</span>
                            <span>{transition.name}</span>
                          </Button>
                        ))}
                      </div>
                    </div>

                    {currentLayer && (currentLayer.type === "video" || currentLayer.type === "image") && (
                      <Card className="bg-gray-700/50 border-gray-600 p-4">
                        <h4 className="text-white font-semibold mb-3">Color Grading</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Brightness</span>
                              <span className="text-white">{currentLayer.properties.brightness}</span>
                            </div>
                            <Slider
                              value={[currentLayer.properties.brightness! + 50]}
                              onValueChange={([value]) =>
                                updateLayerProperty(currentLayer.id, "brightness", value - 50)
                              }
                              max={100}
                              step={1}
                              className="w-full"
                            />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Contrast</span>
                              <span className="text-white">{currentLayer.properties.contrast}</span>
                            </div>
                            <Slider
                              value={[currentLayer.properties.contrast! + 50]}
                              onValueChange={([value]) => updateLayerProperty(currentLayer.id, "contrast", value - 50)}
                              max={100}
                              step={1}
                              className="w-full"
                            />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Saturation</span>
                              <span className="text-white">{currentLayer.properties.saturation}</span>
                            </div>
                            <Slider
                              value={[currentLayer.properties.saturation! + 50]}
                              onValueChange={([value]) =>
                                updateLayerProperty(currentLayer.id, "saturation", value - 50)
                              }
                              max={100}
                              step={1}
                              className="w-full"
                            />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Blur</span>
                              <span className="text-white">{currentLayer.properties.blur}</span>
                            </div>
                            <Slider
                              value={[currentLayer.properties.blur!]}
                              onValueChange={([value]) => updateLayerProperty(currentLayer.id, "blur", value)}
                              max={20}
                              step={1}
                              className="w-full"
                            />
                          </div>
                        </div>
                      </Card>
                    )}

                    <div className="space-y-2">
                      <h4 className="text-white font-semibold">AI Tools</h4>
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          className="w-full border-purple-600 text-purple-400 hover:bg-purple-600/20 bg-transparent"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Auto Scene Detection
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full border-purple-600 text-purple-400 hover:bg-purple-600/20 bg-transparent"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          AI Voiceover
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full border-purple-600 text-purple-400 hover:bg-purple-600/20 bg-transparent"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Smart SFX
                        </Button>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="text" className="mt-4">
                <div className="space-y-4">
                  <Button className="w-full bg-red-600 hover:bg-red-700" onClick={() => addLayer("text")}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Text Layer
                  </Button>

                  <div className="space-y-2">
                    <h4 className="text-white font-semibold">Text Styles</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {textStyles.map((style) => (
                        <Button
                          key={style.name}
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-red-600/20 hover:border-red-500 bg-transparent text-xs"
                          onClick={() => {
                            if (currentLayer && currentLayer.type === "text") {
                              updateLayerProperty(currentLayer.id, "fontSize", style.fontSize)
                              updateLayerProperty(currentLayer.id, "fontFamily", style.fontFamily)
                              updateLayerProperty(currentLayer.id, "textColor", style.textColor)
                            }
                          }}
                        >
                          {style.name}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {currentLayer && currentLayer.type === "text" && (
                    <Card className="bg-gray-700/50 border-gray-600 p-4">
                      <h4 className="text-white font-semibold mb-3">Text Properties</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="text-gray-400 text-sm">Text Content</label>
                          <Input
                            value={currentLayer.content || ""}
                            onChange={(e) => updateLayerContent(currentLayer.id, e.target.value)}
                            className="bg-gray-700 border-gray-600 text-white"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Font Size</span>
                            <span className="text-white">{currentLayer.properties.fontSize}px</span>
                          </div>
                          <Slider
                            value={[currentLayer.properties.fontSize!]}
                            onValueChange={([value]) => updateLayerProperty(currentLayer.id, "fontSize", value)}
                            min={12}
                            max={120}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Opacity</span>
                            <span className="text-white">{currentLayer.properties.opacity}%</span>
                          </div>
                          <Slider
                            value={[currentLayer.properties.opacity!]}
                            onValueChange={([value]) => updateLayerProperty(currentLayer.id, "opacity", value)}
                            max={100}
                            step={1}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="shapes" className="mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-white font-semibold">Basic Shapes</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {shapes.map((shape) => (
                        <Button
                          key={shape.name}
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-red-600/20 hover:border-red-500 bg-transparent"
                          onClick={() => addLayer("shape")}
                        >
                          <shape.icon className="w-4 h-4 mr-1" style={{ color: shape.color }} />
                          {shape.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </aside>

          {/* Main Editor Area */}
          <div className="flex-1 flex flex-col">
            {/* Preview Area */}
            <div className="flex-1 bg-black flex items-center justify-center p-8">
              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden max-w-4xl w-full relative">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <Film className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">Video Preview</p>
                    <p className="text-gray-500 text-sm">Upload media to start editing</p>
                  </div>
                </div>
                {/* Preview Controls Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="bg-red-600 hover:bg-red-700 rounded-full w-10 h-10"
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <span className="text-white text-sm font-mono">{formatTime(currentTime)}</span>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-400 text-sm font-mono">{formatTime(duration)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-white" />
                        <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-20" />
                        <span className="text-white text-sm w-8">{volume[0]}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="h-80 bg-gray-800 border-t border-gray-700">
              <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-gray-400" />
                  <span className="text-white text-sm">Timeline</span>
                  <span className="text-gray-400 text-xs">({layers.length} layers)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-600 text-gray-300 bg-transparent"
                    onClick={() => currentLayer && duplicateLayer(currentLayer.id)}
                    disabled={!currentLayer}
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Duplicate
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-600 text-gray-300 bg-transparent hover:border-red-500 hover:text-red-400"
                    onClick={() => currentLayer && deleteLayer(currentLayer.id)}
                    disabled={!currentLayer || layers.length <= 1}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
              <div className="flex-1 relative">
                <canvas
                  ref={canvasRef}
                  width={1200}
                  height={240}
                  className="w-full h-full cursor-crosshair"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const x = e.clientX - rect.left
                    const y = e.clientY - rect.top
                    const newTime = (x / rect.width) * duration
                    setCurrentTime(newTime)

                    // Select layer based on click position
                    const trackHeight = (240 - 20) / layers.length
                    const clickedTrack = Math.floor((y - 20) / trackHeight)
                    if (clickedTrack >= 0 && clickedTrack < layers.length) {
                      setSelectedLayer(clickedTrack)
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <EmbotChat context="film" />
      </div>
    </AuthGuard>
  )
}
