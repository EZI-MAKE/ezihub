"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Upload, Film, FileVideo, X, Check } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function UploadPage() {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{ id: number; name: string; size: string; status: "uploading" | "complete" | "error" }>
  >([])
  const [isDragging, setIsDragging] = useState(false)

  const handleFileUpload = () => {
    const newFile = {
      id: Date.now(),
      name: "sample-video.mp4",
      size: "125 MB",
      status: "uploading" as const,
    }
    setUploadedFiles((prev) => [...prev, newFile])

    // Simulate upload progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      setUploadProgress(progress)
      if (progress >= 100) {
        clearInterval(interval)
        setUploadedFiles((prev) =>
          prev.map((file) => (file.id === newFile.id ? { ...file, status: "complete" } : file)),
        )
        setUploadProgress(0)
      }
    }, 200)
  }

  const removeFile = (id: number) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== id))
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-gray-400 hover:text-white" asChild>
              <Link href="/create/film">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">Upload Video Files</h1>
              <p className="text-gray-400">Import your existing footage to start editing</p>
            </div>
          </div>

          {/* Upload Area */}
          <Card
            className={`border-2 border-dashed p-12 text-center transition-colors ${
              isDragging
                ? "border-red-500 bg-red-500/10"
                : "border-gray-600 bg-gray-800/30 hover:border-gray-500 hover:bg-gray-800/50"
            }`}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragging(false)
              handleFileUpload()
            }}
          >
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Drop your video files here</h3>
                <p className="text-gray-400 mb-4">or click to browse and select files</p>
                <Button className="bg-red-600 hover:bg-red-700" onClick={handleFileUpload}>
                  <Upload className="w-4 h-4 mr-2" />
                  Choose Files
                </Button>
              </div>
              <div className="text-sm text-gray-500">Supported formats: MP4, MOV, AVI, MKV • Max file size: 2GB</div>
            </div>
          </Card>

          {/* Upload Progress */}
          {uploadProgress > 0 && (
            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">Uploading...</span>
                  <span className="text-gray-400">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="w-full" />
              </div>
            </Card>
          )}

          {/* Uploaded Files */}
          {uploadedFiles.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">Uploaded Files</h3>
              <div className="space-y-3">
                {uploadedFiles.map((file) => (
                  <Card key={file.id} className="bg-gray-800/50 border-gray-700 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                          <FileVideo className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{file.name}</h4>
                          <p className="text-gray-400 text-sm">{file.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {file.status === "complete" && (
                          <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                        {file.status === "uploading" && (
                          <div className="w-6 h-6 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.id)}
                          className="text-gray-400 hover:text-red-400"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Next Steps */}
          {uploadedFiles.some((file) => file.status === "complete") && (
            <Card className="bg-gray-800/30 border-gray-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold mb-2">Ready to start editing?</h3>
                  <p className="text-gray-400 text-sm">
                    Your files have been uploaded successfully. Open the editor to start creating your film.
                  </p>
                </div>
                <Button className="bg-red-600 hover:bg-red-700" asChild>
                  <Link href="/create/film/editor?mode=upload">
                    <Film className="w-4 h-4 mr-2" />
                    Open Editor
                  </Link>
                </Button>
              </div>
            </Card>
          )}

          {/* Tips */}
          <Card className="bg-blue-900/20 border-blue-700/50 p-6">
            <h3 className="text-blue-400 font-semibold mb-3">Upload Tips</h3>
            <ul className="text-blue-300 text-sm space-y-2">
              <li>• Higher resolution files (1080p, 4K) provide better quality but take longer to upload</li>
              <li>• Organize your clips by scene or sequence for easier editing</li>
              <li>• Consider uploading audio files separately for better control over sound mixing</li>
              <li>• Use consistent frame rates across clips for smoother editing experience</li>
            </ul>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
