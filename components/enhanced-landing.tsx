"use client"

import { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Rocket,
  Music,
  Gamepad2,
  Clapperboard,
  Code2,
  Sparkles,
  Wand2,
  Cloud,
  Users,
  GraduationCap,
  Mail,
  Phone,
  CheckCircle2,
  ChevronRight,
  X,
  PlayCircle,
  Sun,
  Moon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

// ————————————————————————————————
// EziMake Single-File Landing + EMbot Demo
// Pulls from earlier chats: EMbot guidance, start from scratch/templates/co-create,
// recruitment & collaboration, cross‑media export, cloud projects, sleek/glassmorphism,
// dark mode, full‑screen EMbot flow.
// ————————————————————————————————

// Utility: useMouseTilt — adds a subtle 3D tilt on hover
function useMouseTilt() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current as HTMLElement | null
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      el.style.transform = `rotateX(${py * -6}deg) rotateY(${px * 10}deg) translateZ(0)`
    }
    const onLeave = () => {
      el.style.transform = "rotateX(0) rotateY(0)"
    }
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)
    return () => {
      el.removeEventListener("mousemove", onMove)
      el.removeEventListener("mouseleave", onLeave)
    }
  }, [])
  return ref
}

// Mock data
const personas = [
  {
    key: "games",
    name: "Game Devs",
    icon: Gamepad2,
    bullets: [
      "Drag‑drop scenes or code with EMbot",
      "Templates for platformer, runner, puzzle",
      "Export to WebGL / Windows / Android",
    ],
  },
  {
    key: "music",
    name: "Music Makers",
    icon: Music,
    bullets: ["AI stems & mastering", "Beat templates + sampler", "Export WAV/MP3 + stems"],
  },
  {
    key: "film",
    name: "Filmmakers",
    icon: Clapperboard,
    bullets: ["Storyboard → shot list with EMbot", "AI b‑roll & subtitles", "Export 4K or social crops"],
  },
  {
    key: "web",
    name: "Web Builders",
    icon: Code2,
    bullets: ["One‑click sections & CMS", "3D & glassmorphism presets", "Export to Next.js/Vercel"],
  },
]

// Pricing (example — values in SLE can be wired later)
const tiers = [
  {
    name: "Free",
    price: "$0",
    tagline: "Learn & explore",
    features: ["100 daily credits", "Basic creation tools", "Community templates", "1 project • 1GB cloud"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Premium",
    price: "$30/mo",
    tagline: "Unlimited creation",
    features: ["Unlimited credits", "Full EMbot access", "All creation tools", "Unlimited projects • 200GB cloud"],
    cta: "Upgrade",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$90/mo",
    tagline: "Teams & multi-device",
    features: ["Everything in Premium", "20+ device access", "Team collaboration", "Priority support • 2TB cloud"],
    cta: "Contact Sales",
    popular: false,
  },
]

// Simple EMbot step schema
const WIZARDS: Record<string, { title: string; steps: string[] }> = {
  games: {
    title: "Create a Playable Game",
    steps: [
      "Choose: Template / Scratch / Co‑create",
      "Core loop & input setup",
      "Assets: art, audio, physics",
      "Build & export (WebGL)",
    ],
  },
  music: {
    title: "Produce a Track",
    steps: [
      "Choose: Template / Scratch / Co‑create",
      "Tempo, key, vibe",
      "Arrange, stems, master",
      "Export WAV/MP3 + stems",
    ],
  },
  film: {
    title: "Make a Short Film",
    steps: [
      "Choose: Template / Scratch / Co‑create",
      "Script → storyboard",
      "Edit, subtitles, grades",
      "Export 4K & social",
    ],
  },
  web: {
    title: "Ship a Web Experience",
    steps: ["Choose: Template / Scratch / Co‑create", "Pages & CMS setup", "3D/glass effects", "Export Next.js/Vercel"],
  },
}

function GradientBg() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#00B7FF]/30 via-[#8B5CF6]/20 to-[#A855F7]/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-gradient-to-br from-transparent via-[#A855F7]/10 to-[#8B5CF6]/5 blur-2xl" />
      <div className="absolute top-1/2 left-0 h-48 w-48 rounded-full bg-gradient-to-br from-[#6366F1]/20 via-[#8B5CF6]/15 to-transparent blur-2xl" />
    </div>
  )
}

function Nav({ onOpenWizard, dark, setDark }: any) {
  return (
    <header
      className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-[#0D0F17]/60 border-b border-[#1C2230]"
      style={{ backgroundColor: "#0D0F17aa" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/ezimake-logo.png" alt="EziMake HUB" className="h-9 w-9" />
          <span className="font-semibold tracking-tight text-[#FFFFFF]">EziMake HUB</span>
          <Badge
            variant="secondary"
            className="ml-2 bg-gradient-to-r from-[#141823] to-[#8B5CF6]/20 text-[#A0EEFF] border-[#8B5CF6]/30"
          >
            EMbot Inside
          </Badge>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-[#A0EEFF]">
          <a href="#features" className="hover:text-[#8B5CF6] transition-colors">
            Features
          </a>
          <a href="#personas" className="hover:text-[#8B5CF6] transition-colors">
            Creators
          </a>
          <a href="#pricing" className="hover:text-[#8B5CF6] transition-colors">
            Pricing
          </a>
          <a href="#recruit" className="hover:text-[#8B5CF6] transition-colors">
            Recruit
          </a>
          <a href="#contact" className="hover:text-[#8B5CF6] transition-colors">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4 text-[#A0EEFF]" />
            <Switch checked={dark} onCheckedChange={setDark} />
            <Moon className="h-4 w-4 text-[#8B5CF6]" />
          </div>
          <Button
            variant="outline"
            onClick={onOpenWizard}
            className="rounded-2xl bg-transparent border-[#00B7FF] text-[#00B7FF] hover:bg-gradient-to-r hover:from-[#009ED6] hover:to-[#8B5CF6] hover:text-[#FFFFFF] hover:border-[#8B5CF6]"
          >
            Open EMbot
          </Button>
          <Button
            className="rounded-2xl bg-gradient-to-r from-[#00B7FF] via-[#6DD6FF] to-[#8B5CF6] text-[#0D0F17] hover:opacity-90"
            onClick={() => (window.location.href = "/dashboard")}
          >
            Start Free
          </Button>
        </div>
      </div>
    </header>
  )
}

function Hero({ onOpenWizard }: { onOpenWizard: () => void }) {
  return (
    <section className="relative" style={{ backgroundColor: "#0D0F17" }}>
      <GradientBg />
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <Badge className="rounded-full bg-gradient-to-r from-[#141823] to-[#8B5CF6]/20 text-[#A0EEFF] border-[#8B5CF6]/30">
            All‑in‑one creative hub
          </Badge>
          <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B7FF] via-[#6DD6FF] to-[#8B5CF6]">
              Create. Collaborate. EziMake.
            </span>
          </h1>
          <p className="mt-4 text-lg text-[#A0EEFF]">All-in-one creative hub for games, music, and video.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-2xl bg-gradient-to-r from-[#00B7FF] via-[#6DD6FF] to-[#8B5CF6] text-[#0D0F17] hover:opacity-90"
              onClick={onOpenWizard}
            >
              <Sparkles className="mr-2 h-5 w-5" /> Try EMbot Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-2xl bg-transparent border-[#00B7FF] text-[#00B7FF] hover:bg-gradient-to-r hover:from-[#009ED6] hover:to-[#8B5CF6] hover:text-[#FFFFFF] hover:border-[#8B5CF6]"
            >
              <PlayCircle className="mr-2 h-5 w-5" /> Watch Overview
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-[#A0EEFF]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" /> Cloud projects
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#6DD6FF]" /> Cross‑media export
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" /> Recruit pros
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-[#141823] to-[#8B5CF6]/10 backdrop-blur-xl shadow-2xl border border-[#8B5CF6]/20" />
          <div className="aspect-video rounded-3xl border border-[#8B5CF6]/30 overflow-hidden">
            <DemoPreview />
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureGrid() {
  const items = [
    { icon: Gamepad2, title: "Game Creation", desc: "Build platformers, RPGs, and more—no code required." },
    { icon: Music, title: "Music Production", desc: "Compose, mix, and master tracks in the cloud." },
    { icon: Clapperboard, title: "Video Editing", desc: "Create short films, trailers, and visual effects." },
    { icon: Code2, title: "Web Development", desc: "Build responsive websites with modern frameworks." },
    { icon: Cloud, title: "Cloud Projects", desc: "Versioned projects with assets, comments, and roles." },
    { icon: Users, title: "Recruit & Collaborate", desc: "Find pros, invite teammates, track tasks & approvals." },
  ]
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-16" style={{ backgroundColor: "#0D0F17" }}>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FFFFFF]">
        Everything you need to create
      </h2>
      <p className="text-[#A0EEFF] mt-2">Problem → solution, without the tool‑sprawl.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="rounded-2xl border-[#1C2230] bg-[#141823] hover:border-[#8B5CF6] hover:shadow-lg hover:shadow-[#8B5CF6]/10 transition shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                {it.icon && <it.icon className={`h-6 w-6 ${i % 2 === 0 ? "text-[#6DD6FF]" : "text-[#8B5CF6]"}`} />}
                <CardTitle className="text-[#FFFFFF]">{it.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-[#A0EEFF]">{it.desc}</CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Personas({ onOpenWizard }: { onOpenWizard: () => void }) {
  return (
    <section id="personas" className="mx-auto max-w-7xl px-4 pb-8" style={{ backgroundColor: "#0D0F17" }}>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FFFFFF]">Built for every creator</h2>
      <p className="text-[#A0EEFF] mt-2">Pick a track and ship something today.</p>
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {personas.map((p) => (
          <PersonaCard key={p.key} p={p} onOpenWizard={() => onOpenWizardWith(p.key, onOpenWizard)} />
        ))}
      </div>
    </section>
  )
}

function onOpenWizardWith(key: string, cb: () => void) {
  // store preferred wizard in sessionStorage so EMbot opens on that tab
  if (typeof window !== "undefined") sessionStorage.setItem("ezimake_pref", key)
  cb()
}

function PersonaCard({ p, onOpenWizard }: any) {
  const tilt = useMouseTilt()
  return (
    <Card
      ref={tilt as any}
      className="rounded-3xl border-[#1C2230] bg-[#141823] backdrop-blur-xl transition-transform will-change-transform hover:border-[#8B5CF6] hover:shadow-lg hover:shadow-[#8B5CF6]/10"
    >
      <CardHeader>
        <div className="flex items-center gap-3">
          {p.icon && <p.icon className="h-6 w-6 text-[#8B5CF6]" />}
          <CardTitle className="text-[#FFFFFF]">{p.name}</CardTitle>
        </div>
        <CardDescription className="text-[#A0EEFF]">Get started in minutes with EMbot.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-[#A0EEFF]">
          {p.bullets.map((b: string) => (
            <li key={b} className="flex gap-2">
              <ChevronRight className="h-4 w-4 mt-0.5 text-[#8B5CF6]" /> {b}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full rounded-2xl bg-gradient-to-r from-[#00B7FF] via-[#6DD6FF] to-[#8B5CF6] text-[#0D0F17] hover:opacity-90"
          onClick={onOpenWizard}
        >
          Make {p.name.split(" ")[0]}
        </Button>
      </CardFooter>
    </Card>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-16" style={{ backgroundColor: "#0D0F17" }}>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FFFFFF]">Simple, transparent pricing</h2>
      <p className="text-[#A0EEFF] mt-2">Start free. Scale when you're ready.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <Card
            key={t.name}
            className={`rounded-3xl border-[#1C2230] backdrop-blur-xl ${
              t.popular ? "ring-2 ring-[#8B5CF6]/40 border-[#8B5CF6]/30" : ""
            } bg-[#141823]`}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-[#FFFFFF]">{t.name}</CardTitle>
                {t.popular && (
                  <Badge className="bg-gradient-to-r from-[#00B7FF] to-[#8B5CF6] text-[#0D0F17]">Popular</Badge>
                )}
              </div>
              <CardDescription className="text-[#A0EEFF]">{t.tagline}</CardDescription>
              <div className="text-4xl font-semibold mt-2 text-[#FFFFFF]">{t.price}</div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-[#A0EEFF]">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <CheckCircle2
                      className={`h-4 w-4 mt-0.5 ${Math.random() > 0.5 ? "text-[#6DD6FF]" : "text-[#8B5CF6]"}`}
                    />{" "}
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full rounded-2xl bg-gradient-to-r from-[#00B7FF] via-[#6DD6FF] to-[#8B5CF6] text-[#0D0F17] hover:opacity-90">
                {t.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Recruit() {
  return (
    <section id="recruit" className="mx-auto max-w-7xl px-4 py-16" style={{ backgroundColor: "#0D0F17" }}>
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FFFFFF]">
          Join Our Creative Community
        </h2>
        <p className="text-[#A0EEFF] mt-2 max-w-2xl mx-auto">
          We're building the future of creative collaboration. Connect with talented creators, find your next project
          partner, or join our growing team.
        </p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card className="rounded-3xl border-[#1C2230] bg-[#141823] backdrop-blur-xl">
            <CardHeader>
              <Users className="h-8 w-8 mx-auto text-[#6DD6FF]" />
              <CardTitle className="text-[#FFFFFF]">Find Collaborators</CardTitle>
              <CardDescription className="text-[#A0EEFF]">
                Connect with developers, artists, musicians, and filmmakers
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="rounded-3xl border-[#1C2230] bg-[#141823] backdrop-blur-xl">
            <CardHeader>
              <Rocket className="h-8 w-8 mx-auto text-[#6DD6FF]" />
              <CardTitle className="text-[#FFFFFF]">Join Projects</CardTitle>
              <CardDescription className="text-[#A0EEFF]">
                Contribute to exciting creative projects and build your portfolio
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="rounded-3xl border-[#1C2230] bg-[#141823] backdrop-blur-xl">
            <CardHeader>
              <GraduationCap className="h-8 w-8 mx-auto text-[#6DD6FF]" />
              <CardTitle className="text-[#FFFFFF]">Work With Us</CardTitle>
              <CardDescription className="text-[#A0EEFF]">
                Help us build the next generation of creative tools
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-16" style={{ backgroundColor: "#0D0F17" }}>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FFFFFF]">Get in Touch</h2>
          <p className="text-[#A0EEFF] mt-2">Have questions? Want to collaborate? We'd love to hear from you.</p>
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#8B5CF6]" />
              <span className="text-[#A0EEFF]">ezimake0@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#6DD6FF]" />
              <span className="text-[#A0EEFF]">Contact number coming soon</span>
            </div>
          </div>
        </div>
        <Card className="rounded-3xl border-[#8B5CF6]/30 bg-[#141823] backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-[#FFFFFF]">Send us a message</CardTitle>
            <CardDescription className="text-[#A0EEFF]">We'll get back to you as soon as possible</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[#A0EEFF]">Name</Label>
                <Input
                  placeholder="Your name"
                  className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF] focus:border-[#8B5CF6]"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[#A0EEFF]">Email</Label>
                <Input
                  placeholder="your@email.com"
                  className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF] focus:border-[#8B5CF6]"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[#A0EEFF]">Subject</Label>
              <Input
                placeholder="What's this about?"
                className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF] focus:border-[#8B5CF6]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[#A0EEFF]">Message</Label>
              <Textarea
                placeholder="Tell us more..."
                rows={4}
                className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF] focus:border-[#8B5CF6]"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded-2xl bg-gradient-to-r from-[#00B7FF] via-[#6DD6FF] to-[#8B5CF6] text-[#0D0F17] hover:opacity-90">
              Send Message
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer
      className="mx-auto max-w-7xl px-4 py-10 border-t border-[#8B5CF6]/20"
      style={{ backgroundColor: "#0D0F17" }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <p className="text-[#A0EEFF]">© 2025 EziMake HUB. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#8B5CF6]" />
              <span className="text-[#A0EEFF]">ezimake0@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#6DD6FF]" />
              <span className="text-[#A0EEFF]">Contact: TBD</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <a href="/terms" className="text-[#A0EEFF] hover:text-[#8B5CF6]">
            Terms
          </a>
          <a href="/privacy" className="text-[#A0EEFF] hover:text-[#8B5CF6]">
            Privacy
          </a>
          <a href="/support" className="text-[#A0EEFF] hover:text-[#8B5CF6]">
            Support
          </a>
          <a href="/about" className="text-[#A0EEFF] hover:text-[#8B5CF6]">
            About
          </a>
        </div>
      </div>
    </footer>
  )
}

function DemoPreview() {
  return (
    <div className="h-full w-full grid place-items-center bg-gradient-to-b from-[#141823] via-[#8B5CF6]/5 to-[#0D0F17]">
      <div className="text-center p-6">
        <div className="text-xs uppercase tracking-widest text-[#8B5CF6]">EMbot Preview</div>
        <div className="mt-2 text-2xl font-semibold text-[#FFFFFF]">Pick a path • Build • Export</div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {personas.slice(0, 4).map((p, i) => (
            <div
              key={p.key}
              className="rounded-2xl border border-[#8B5CF6]/20 bg-gradient-to-br from-[#141823] to-[#8B5CF6]/5 backdrop-blur-xl p-3 text-left"
            >
              <div className="flex items-center gap-2 text-[#FFFFFF]">
                {p.icon && <p.icon className="h-4 w-4 text-[#8B5CF6]" />} {p.name}
              </div>
              <div className="text-xs text-[#A0EEFF] mt-1">Templates • Scratch • Co‑create</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function EmbotModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [tab, setTab] = useState<string>("games")
  const [step, setStep] = useState<number>(0)
  const pref = typeof window !== "undefined" ? sessionStorage.getItem("ezimake_pref") : null
  useEffect(() => {
    if (open && pref && WIZARDS[pref]) setTab(pref)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const wizard = WIZARDS[tab]
  const progress = (step / (wizard.steps.length - 1)) * 100

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[85vh] p-0 overflow-hidden rounded-3xl bg-[#0D0F17] border-[#1C2230]">
        <div className="h-full grid md:grid-cols-3">
          {/* Left: Nav */}
          <div className="hidden md:flex flex-col gap-2 p-4 border-r border-[#1C2230] bg-[#141823] backdrop-blur-xl">
            <div className="text-sm font-medium text-[#A0EEFF] px-2">EMbot Tracks</div>
            <Tabs value={tab} onValueChange={setTab} orientation="vertical" className="flex-1">
              <TabsList className="grid grid-rows-4 h-full items-start gap-2 bg-transparent p-0">
                {personas.map((p) => (
                  <TabsTrigger
                    key={p.key}
                    value={p.key}
                    className="justify-start rounded-xl border border-[#1C2230] bg-[#141823] backdrop-blur hover:opacity-100 text-[#A0EEFF] data-[state=active]:bg-[#00B7FF] data-[state=active]:text-[#0D0F17]"
                  >
                    {p.icon && <p.icon className="h-4 w-4 mr-2" />} {p.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <div className="mt-auto text-xs text-[#A0EEFF] p-2">Guided steps • Templates • Export</div>
          </div>

          {/* Right: Wizard */}
          <div className="col-span-2 p-6 relative bg-[#0D0F17]">
            <button
              onClick={() => onOpenChange(false)}
              className="absolute right-4 top-4 p-2 rounded-xl border border-[#1C2230] hover:bg-[#141823] text-[#A0EEFF]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-xs uppercase tracking-widest text-[#A0EEFF]">EMbot</div>
            <h3 className="text-2xl font-semibold mt-1 flex items-center gap-2 text-[#FFFFFF]">
              {wizard.title}
              <Badge variant="secondary" className="bg-[#141823] text-[#A0EEFF] border-[#1C2230]">
                Step {step + 1} / {wizard.steps.length}
              </Badge>
            </h3>

            <Progress value={progress} className="mt-3" />

            <div className="mt-6 space-y-4">
              <Card className="rounded-2xl border-[#1C2230] bg-[#141823] backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-[#FFFFFF]">{wizard.steps[step]}</CardTitle>
                  <CardDescription className="text-[#A0EEFF]">
                    Follow the prompt and EMbot will scaffold everything.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {step === 0 && <StepChooseMode />}
                  {step === 1 && <StepConfig tab={tab} />}
                  {step === 2 && <StepAssets tab={tab} />}
                  {step === 3 && <StepExport tab={tab} />}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="rounded-2xl bg-transparent border-[#00B7FF] text-[#00B7FF] hover:bg-[#009ED6] hover:text-[#FFFFFF]"
                  >
                    Back
                  </Button>
                  {step < wizard.steps.length - 1 ? (
                    <Button
                      onClick={() => setStep((s) => Math.min(wizard.steps.length - 1, s + 1))}
                      className="rounded-2xl bg-gradient-to-r from-[#00B7FF] to-[#6DD6FF] text-[#0D0F17] hover:opacity-90"
                    >
                      Continue <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  ) : (
                    <Button className="rounded-2xl bg-gradient-to-r from-[#00B7FF] to-[#6DD6FF] text-[#0D0F17] hover:opacity-90">
                      Finish & Generate
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function StepChooseMode() {
  const options = [
    { k: "template", title: "Use a Template", desc: "Kickstart with curated setups for your track.", icon: Sparkles },
    { k: "scratch", title: "Start from Scratch", desc: "An empty canvas with helpful prompts.", icon: Code2 },
    { k: "cocreate", title: "Co‑create with AI", desc: "Live pair‑making with EMbot.", icon: Wand2 },
  ]
  return (
    <div className="grid md:grid-cols-3 gap-3">
      {options.map((o) => (
        <div
          key={o.k}
          className="rounded-2xl border border-[#1C2230] p-4 bg-[#141823] backdrop-blur hover:border-[#00B7FF] cursor-pointer"
        >
          <div className="flex items-center gap-2 text-[#FFFFFF]">
            {o.icon && <o.icon className="h-4 w-4 mr-2 text-[#6DD6FF]" />} {o.title}
          </div>
          <div className="text-sm text-[#A0EEFF] mt-1">{o.desc}</div>
        </div>
      ))}
    </div>
  )
}

function StepConfig({ tab }: { tab: string }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label className="text-[#A0EEFF]">Project Name</Label>
        <Input
          placeholder={`My ${tab} project`}
          className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF]"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-[#A0EEFF]">Style / Vibe</Label>
        <Input
          placeholder="e.g. Lo‑fi neon, cinematic, retro"
          className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF]"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-[#A0EEFF]">Target Platform</Label>
        <Input
          placeholder="WebGL, Next.js, WAV/MP3, 4K"
          className="bg-[#0D0F17] border-[#1C2230] text-[#FFFFFF] placeholder:text-[#A0EEFF]"
        />
      </div>
    </div>
  )
}

function StepAssets({ tab }: { tab: string }) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#1C2230] p-4 bg-[#141823] text-[#A0EEFF]">
        Upload or drag‑drop your assets here (images, audio, footage, code).{" "}
        <span className="opacity-60">(Mock dropzone)</span>
      </div>
      <div className="text-sm text-[#A0EEFF] mt-4">EMbot can also generate placeholder assets you can swap later.</div>
    </div>
  )
}

function StepExport({ tab }: { tab: string }) {
  const targets = {
    games: ["WebGL", "Windows", "Android"],
    music: ["WAV", "MP3", "Stems"],
    film: ["4K", "1080p", "Social crops"],
    web: ["Next.js", "Static", "Vercel"],
  } as Record<string, string[]>
  return (
    <div>
      <div className="text-sm text-[#A0EEFF] mb-3">Pick export targets:</div>
      <div className="flex flex-wrap gap-2">
        {targets[tab].map((t) => (
          <Badge
            key={t}
            variant="secondary"
            className="cursor-pointer bg-[#141823] text-[#A0EEFF] border-[#1C2230] hover:bg-[#00B7FF] hover:text-[#0D0F17]"
          >
            {t}
          </Badge>
        ))}
      </div>
      <div className="text-[#A0EEFF] text-sm mt-4">
        Exports will be available in your cloud project with share links.
      </div>
    </div>
  )
}

export default function EziMakeLanding() {
  const [openWizard, setOpenWizard] = useState(false)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", dark)
  }, [dark])

  return (
    <div className="min-h-screen text-[#FFFFFF]" style={{ backgroundColor: "#0D0F17" }}>
      <Nav onOpenWizard={() => setOpenWizard(true)} dark={dark} setDark={setDark} />
      <main>
        <Hero onOpenWizard={() => setOpenWizard(true)} />
        <FeatureGrid />
        <Personas onOpenWizard={() => setOpenWizard(true)} />
        <Pricing />
        <Recruit />
        <Contact />
      </main>
      <Footer />
      <EmbotModal open={openWizard} onOpenChange={setOpenWizard} />
    </div>
  )
}
