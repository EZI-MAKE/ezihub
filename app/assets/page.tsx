"use client"

import type React from "react"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Grid, Upload, ImageIcon, Music, Video, FileText, Download, MoreVertical } from "lucide-react"
import { useState, useEffect } from "react"

interface Asset {
  id: string
  name: string
  type: "image" | "audio" | "video" | "document"
  size: string
  uploadDate: string
  project?: string
  url?: string
}

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([])

  useEffect(() => {
    const savedAssets = localStorage.getItem("ezimake-assets")
    if (savedAssets) {
      setAssets(JSON.parse(savedAssets))
    } else {
      // Sample assets for demonstration
      const sampleAssets: Asset[] = [
        {
          id: "1",
          name: "hero-background.jpg",
          type: "image",
          size: "2.4 MB",
          uploadDate: "2 hours ago",
          project: "Space Explorer Game",
          url: "/vast-starfield.png",
        },
        {
          id: "2",
          name: "ambient-loop.mp3",
          type: "audio",
          size: "5.1 MB",
          uploadDate: "1 day ago",
          project: "Ambient Soundtrack",
        },
        {
          id: "3",
          name: "intro-video.mp4",
          type: "video",
          size: "45.2 MB",
          uploadDate: "3 days ago",
          project: "Product Demo Video",
        },
        {
          id: "4",
          name: "game-sprites.png",
          type: "image",
          size: "1.8 MB",
          uploadDate: "1 week ago",
          project: "Space Explorer Game",
          url: "/game-sprites.png",
        },
        {
          id: "5",
          name: "script-draft.txt",
          type: "document",
          size: "24 KB",
          uploadDate: "2 weeks ago",
          project: "Tutorial Series",
        },
      ]
      setAssets(sampleAssets)
      localStorage.setItem("ezimake-assets", JSON.stringify(sampleAssets))
    }
  }, [])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newAssets: Asset[] = Array.from(files).map((file) => ({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type.startsWith("image/")
          ? "image"
          : file.type.startsWith("audio/")
            ? "audio"
            : file.type.startsWith("video/")
              ? "video"
              : "document",
        size: (file.size / (1024 * 1024)).toFixed(1) + " MB",
        uploadDate: "Just now",
        url: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
      }))

      const updatedAssets = [...assets, ...newAssets]
      setAssets(updatedAssets)
      localStorage.setItem("ezimake-assets", JSON.stringify(updatedAssets))
    }
  }

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "image":
        return ImageIcon
      case "audio":
        return Music
      case "video":
        return Video
      default:
        return FileText
    }
  }

  const getAssetColor = (type: string) => {
    switch (type) {
      case "image":
        return "bg-blue-600"
      case "audio":
        return "bg-green-600"
      case "video":
        return "bg-red-600"
      default:
        return "bg-gray-600"
    }
  }

  const filterAssetsByType = (type: string) => {
    if (type === "all") return assets
    return assets.filter((asset) => asset.type === type)
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">Asset Library</h1>
              <p className="text-gray-400">Manage all your uploaded files and media assets</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search assets..."
                  className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
                />
              </div>
              <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" className="border-gray-700 text-gray-300 bg-transparent">
                <Grid className="w-4 h-4" />
              </Button>
              <div className="relative">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
              </div>
            </div>
          </div>

          {/* Asset Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="all" className="data-[state=active]:bg-purple-600">
                All Assets ({assets.length})
              </TabsTrigger>
              <TabsTrigger value="image" className="data-[state=active]:bg-purple-600">
                Images ({filterAssetsByType("image").length})
              </TabsTrigger>
              <TabsTrigger value="audio" className="data-[state=active]:bg-purple-600">
                Audio ({filterAssetsByType("audio").length})
              </TabsTrigger>
              <TabsTrigger value="video" className="data-[state=active]:bg-purple-600">
                Video ({filterAssetsByType("video").length})
              </TabsTrigger>
              <TabsTrigger value="document" className="data-[state=active]:bg-purple-600">
                Documents ({filterAssetsByType("document").length})
              </TabsTrigger>
            </TabsList>

            {["all", "image", "audio", "video", "document"].map((tabValue) => (
              <TabsContent key={tabValue} value={tabValue} className="mt-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filterAssetsByType(tabValue).map((asset) => {
                    const IconComponent = getAssetIcon(asset.type)
                    return (
                      <Card
                        key={asset.id}
                        className="bg-gray-800/50 border-gray-700 p-4 hover:bg-gray-800/70 transition-colors group"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div
                            className={`w-10 h-10 ${getAssetColor(asset.type)} rounded-lg flex items-center justify-center`}
                          >
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </Button>
                        </div>

                        {asset.url && asset.type === "image" && (
                          <div className="mb-3 rounded-lg overflow-hidden">
                            <img
                              src={asset.url || "/placeholder.svg"}
                              alt={asset.name}
                              className="w-full h-32 object-cover"
                            />
                          </div>
                        )}

                        <div className="space-y-2">
                          <h3 className="text-white font-medium text-sm truncate" title={asset.name}>
                            {asset.name}
                          </h3>
                          <div className="flex items-center justify-between text-xs text-gray-400">
                            <span>{asset.size}</span>
                            <span>{asset.uploadDate}</span>
                          </div>
                          {asset.project && (
                            <p className="text-xs text-purple-400 truncate">Used in: {asset.project}</p>
                          )}
                          <div className="flex gap-2 pt-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 text-xs border-gray-600 text-gray-300 bg-transparent"
                            >
                              <Download className="w-3 h-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </Card>
                    )
                  })}
                </div>

                {filterAssetsByType(tabValue).length === 0 && (
                  <div className="text-center py-12">
                    <Upload className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      No {tabValue === "all" ? "assets" : tabValue + " files"} yet
                    </h3>
                    <p className="text-gray-400 mb-6">
                      Upload your first {tabValue === "all" ? "asset" : tabValue + " file"} to get started
                    </p>
                    <div className="relative inline-block">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Files
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
