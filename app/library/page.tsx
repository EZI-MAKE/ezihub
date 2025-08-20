import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Grid, Gamepad2, Music, Film, Clock, Folder, MoreVertical } from "lucide-react"

export default function LibraryPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif font-bold text-white">Project Library</h1>
              <p className="text-gray-400">Manage all your creative projects in one place</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search projects..."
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
            </div>
          </div>

          {/* Project Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="all" className="data-[state=active]:bg-purple-600">
                All Projects
              </TabsTrigger>
              <TabsTrigger value="games" className="data-[state=active]:bg-purple-600">
                Games & Web
              </TabsTrigger>
              <TabsTrigger value="music" className="data-[state=active]:bg-purple-600">
                Music
              </TabsTrigger>
              <TabsTrigger value="films" className="data-[state=active]:bg-purple-600">
                Films
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Sample Projects */}
                {[
                  {
                    title: "Space Explorer Game",
                    type: "Web Game",
                    icon: Gamepad2,
                    color: "bg-blue-600",
                    status: "Draft",
                    lastModified: "2 hours ago",
                  },
                  {
                    title: "Ambient Soundtrack",
                    type: "Music Track",
                    icon: Music,
                    color: "bg-green-600",
                    status: "Complete",
                    lastModified: "1 day ago",
                  },
                  {
                    title: "Product Demo Video",
                    type: "Short Film",
                    icon: Film,
                    color: "bg-red-600",
                    status: "In Progress",
                    lastModified: "3 days ago",
                  },
                  {
                    title: "Portfolio Website",
                    type: "Web App",
                    icon: Gamepad2,
                    color: "bg-blue-600",
                    status: "Complete",
                    lastModified: "1 week ago",
                  },
                  {
                    title: "Epic Battle Theme",
                    type: "Game Music",
                    icon: Music,
                    color: "bg-green-600",
                    status: "Draft",
                    lastModified: "2 weeks ago",
                  },
                  {
                    title: "Tutorial Series",
                    type: "Video Series",
                    icon: Film,
                    color: "bg-red-600",
                    status: "In Progress",
                    lastModified: "3 weeks ago",
                  },
                ].map((project, index) => (
                  <Card
                    key={index}
                    className="bg-gray-800/50 border-gray-700 p-6 hover:bg-gray-800/70 transition-colors group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 ${project.color} rounded-lg flex items-center justify-center`}>
                          <project.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{project.title}</h3>
                          <p className="text-gray-400 text-sm">{project.type}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <MoreVertical className="w-4 h-4 text-gray-400" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{project.lastModified}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Folder className="w-4 h-4" />
                          <span>{project.status}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="games" className="mt-6">
              <div className="text-center py-12">
                <Gamepad2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Game Projects Yet</h3>
                <p className="text-gray-400 mb-6">Start creating your first game or web application</p>
                <Button className="bg-blue-600 hover:bg-blue-700">Create Game Project</Button>
              </div>
            </TabsContent>

            <TabsContent value="music" className="mt-6">
              <div className="text-center py-12">
                <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Music Projects Yet</h3>
                <p className="text-gray-400 mb-6">Start composing your first soundtrack or beat</p>
                <Button className="bg-green-600 hover:bg-green-700">Create Music Project</Button>
              </div>
            </TabsContent>

            <TabsContent value="films" className="mt-6">
              <div className="text-center py-12">
                <Film className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Film Projects Yet</h3>
                <p className="text-gray-400 mb-6">Start editing your first video or short film</p>
                <Button className="bg-red-600 hover:bg-red-700">Create Film Project</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
