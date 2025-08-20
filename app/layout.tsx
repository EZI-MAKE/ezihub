import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
import "./globals.css"
import { UsageTrackerProvider } from "@/components/usage-tracker-provider"
import { UsageGuard } from "@/components/usage-guard"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-source-sans",
})

export const metadata: Metadata = {
  title: "EziMake - Create Without Limits",
  description:
    "Web, games, music, and film — all powered by AI, all in one place. The ultimate creative platform for developers, producers, and filmmakers.",
  generator: "EziMake",
  keywords: "game development, music production, film editing, AI creative tools, web development",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} antialiased`}>
      <body>
        <UsageTrackerProvider>
          <UsageGuard>{children}</UsageGuard>
        </UsageTrackerProvider>
      </body>
    </html>
  )
}
