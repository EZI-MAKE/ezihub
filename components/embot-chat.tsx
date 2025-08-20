"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { X, Send, Bot, Minimize2, Maximize2, Lock } from "lucide-react"
import { PlanChecker } from "@/lib/plan-checker"
import { CreditsTracker } from "@/lib/credits-tracker"
import Link from "next/link"

interface Message {
  id: string
  content: string
  sender: "user" | "embot"
  timestamp: Date
}

interface EmbotChatProps {
  context?: "dashboard" | "web-game" | "music" | "film"
}

export function EmbotChat({ context = "dashboard" }: EmbotChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const canUseEMbot = PlanChecker.canUseEMbot()
  const creditsTracker = CreditsTracker.getInstance()

  const contextGreetings = {
    dashboard: "Hey there! I'm EMbot, your creative AI assistant. Ready to build something amazing?",
    "web-game": "I'm here to help you code! Need assistance with HTML, CSS, JavaScript, or game logic?",
    music: "Let's make some music! I can help with composition, mixing, or suggest the perfect sounds.",
    film: "Lights, camera, action! I'm here to help with your video editing, effects, and storytelling.",
  }

  const contextPersonalities = {
    dashboard: "🎨 Creative Guide",
    "web-game": "💻 Code Wizard",
    music: "🎵 Audio Engineer",
    film: "🎬 Film Director",
  }

  useEffect(() => {
    if (isOpen && messages.length === 0 && canUseEMbot) {
      const greeting: Message = {
        id: "1",
        content: contextGreetings[context],
        sender: "embot",
        timestamp: new Date(),
      }
      setMessages([greeting])
    }
  }, [isOpen, context, messages.length, canUseEMbot])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !canUseEMbot) return

    const creditsStatus = creditsTracker.checkCreditsStatus()
    if (creditsStatus.canUse && !creditsTracker.deductEMbotMessage()) {
      window.location.reload()
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      const responses = {
        dashboard: [
          "That's a great idea! Which creation path interests you most?",
          "I can help you get started with any of our tools. What would you like to create?",
          "Let's brainstorm! Tell me more about your vision.",
        ],
        "web-game": [
          "I can help you write that code! Here's a solution...",
          "Great question! Let me show you the best approach for that.",
          "That's a common challenge. Here's how to solve it elegantly.",
        ],
        music: [
          "That chord progression would work perfectly! Try adding...",
          "For that genre, I'd recommend these instruments and effects...",
          "Let's layer some harmonies to make it more dynamic!",
        ],
        film: [
          "That transition would look amazing! Here's how to achieve it...",
          "For that mood, try adjusting the color grading to...",
          "Great storytelling choice! Consider adding a subtle sound effect...",
        ],
      }

      const contextResponses = responses[context]
      const randomResponse = contextResponses[Math.floor(Math.random() * contextResponses.length)]

      const embotMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: randomResponse,
        sender: "embot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, embotMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!canUseEMbot) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          <Button
            disabled
            className="h-14 w-14 rounded-full bg-gray-700 hover:bg-gray-700 shadow-lg opacity-50 cursor-not-allowed"
            size="icon"
          >
            <Lock className="h-6 w-6" />
          </Button>
          {isOpen && (
            <Card className="absolute bottom-16 right-0 w-80 bg-gray-900/95 backdrop-blur-sm border-gray-700 shadow-2xl">
              <div className="p-6 text-center">
                <div className="h-12 w-12 rounded-full bg-gray-700 flex items-center justify-center mx-auto mb-4">
                  <Lock className="h-6 w-6 text-gray-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">EMbot AI Assistant</h3>
                <p className="text-gray-400 text-sm mb-4">
                  EMbot is available on Premium and Enterprise plans. Upgrade to get AI-powered assistance with your
                  creative projects.
                </p>
                <Link href="/pricing">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Upgrade to Premium</Button>
                </Link>
                <Button
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-2 text-gray-400 hover:text-white"
                >
                  Close
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    )
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 z-50"
        size="icon"
      >
        <Bot className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Card
      className={`fixed bottom-6 right-6 bg-gray-900/95 backdrop-blur-sm border-gray-700 shadow-2xl transition-all duration-300 z-50 ${
        isMinimized ? "w-80 h-16" : "w-80 h-96"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">EMbot</h3>
            <p className="text-xs text-gray-400">{contextPersonalities[context]}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMinimized(!isMinimized)}
            className="h-8 w-8 text-gray-400 hover:text-white"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 text-gray-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-64">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.sender === "user"
                      ? "bg-purple-600 text-white"
                      : "bg-gray-800 text-gray-100 border border-gray-700"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 text-gray-100 border border-gray-700 p-3 rounded-lg text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask EMbot anything..."
                className="flex-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="bg-purple-600 hover:bg-purple-700"
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  )
}
