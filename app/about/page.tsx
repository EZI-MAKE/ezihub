import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, ArrowLeft, Users, Target, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Patrick Balboa",
      role: "Chief Executive Officer & Co-Founder",
      description: "Visionary leader driving EziMake HUB's mission to democratize creative technology.",
    },
    {
      name: "Victor Scott",
      role: "Chief Technology Officer",
      description: "Technical architect behind our AI-powered creative platform and EMbot assistant.",
    },
    {
      name: "Reginald Samuels",
      role: "Head of Product Design",
      description: "Creative director ensuring our tools inspire and empower creators worldwide.",
    },
    {
      name: "David Bangura",
      role: "Lead AI Engineer",
      description: "Machine learning expert developing cutting-edge AI for game, music, and film creation.",
    },
    {
      name: "Terrence Macfoy",
      role: "Director of Creative Operations",
      description: "Operations leader optimizing workflows for seamless creative experiences.",
    },
  ]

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

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">About EziMake HUB</h1>
          
        </div>
      </section>

      {/* Mission & History */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className="feature-panel p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-white mb-4">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">
                We want to create a world where anyone can build something meaningful with technology, and everyone has
                the creative tools, resources, and opportunities to do so. Whether it's games, music, or films — all
                powered by AI — we believe creativity contains a world of possibilities that's only limited by curiosity
                and drive to learn.
              </p>
            </Card>

            <Card className="feature-panel p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-white mb-4">Our History</h2>
              <p className="text-gray-300 leading-relaxed">
                When we started EziMake HUB, our goal was to give anyone in the world the ability to create games,
                produce music, and edit films with the power of AI assistance. We set out to create a new, integrated
                way of creating — making it engaging, flexible, and accessible for developers, producers, and filmmakers
                worldwide.
              </p>
            </Card>
          </div>

          <Card className="feature-panel p-8">
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-white mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
                At EziMake HUB, we are committed to empowering all creators, regardless of where they are in their
                creative journeys, to continue to learn, grow, and make an impact on the world around them. We believe
                that with the right tools and AI assistance, anyone can bring their creative visions to life.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">Our Team</h2>
            <p className="text-xl text-gray-400">
              Meet the passionate individuals building the future of creative technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="feature-panel p-6 text-center group hover:scale-105 transition-transform">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-2xl font-bold text-white">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-2">{member.name}</h3>
                <p className="text-purple-400 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <Link href="/" className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white font-serif">EziMake HUB</span>
            </Link>
            <div className="flex items-center gap-6 text-gray-400 text-sm">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/support" className="hover:text-white transition-colors">
                Support
              </Link>
              <span>© 2024 EziMake HUB. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
