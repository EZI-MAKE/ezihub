"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Bell, Shield, Palette, Zap, Monitor } from "lucide-react"

export default function SettingsPage() {
  const [theme, setTheme] = useState("dark")
  const [notifications, setNotifications] = useState({
    projectUpdates: true,
    aiSuggestions: true,
    marketingEmails: false,
    systemAlerts: true,
    weeklyDigest: true,
  })
  const [preferences, setPreferences] = useState({
    autoSave: true,
    highQualityPreviews: false,
    soundEffects: true,
    keyboardShortcuts: true,
    compactMode: false,
  })
  const [aiSettings, setAiSettings] = useState({
    embotAssistance: true,
    autoCodeCompletion: true,
    smartAssetSuggestions: true,
    aiContentGeneration: true,
    contextAwareness: true,
  })

  useEffect(() => {
    // Load settings from localStorage on component mount
    const savedTheme = localStorage.getItem("theme") || "dark"
    const savedNotifications = localStorage.getItem("notifications")
    const savedPreferences = localStorage.getItem("preferences")
    const savedAiSettings = localStorage.getItem("aiSettings")

    setTheme(savedTheme)
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications))
    if (savedPreferences) setPreferences(JSON.parse(savedPreferences))
    if (savedAiSettings) setAiSettings(JSON.parse(savedAiSettings))

    // Apply theme to document
    document.documentElement.classList.toggle("light", savedTheme === "light")
  }, [])

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("light", newTheme === "light")

    // Show theme change notification
    const event = new CustomEvent("theme-changed", { detail: { theme: newTheme } })
    window.dispatchEvent(event)
  }

  const handleNotificationChange = (key: string, value: boolean) => {
    const updated = { ...notifications, [key]: value }
    setNotifications(updated)
    localStorage.setItem("notifications", JSON.stringify(updated))
  }

  const handlePreferenceChange = (key: string, value: boolean) => {
    const updated = { ...preferences, [key]: value }
    setPreferences(updated)
    localStorage.setItem("preferences", JSON.stringify(updated))
  }

  const handleAiSettingChange = (key: string, value: boolean) => {
    const updated = { ...aiSettings, [key]: value }
    setAiSettings(updated)
    localStorage.setItem("aiSettings", JSON.stringify(updated))
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Settings</h1>
            <p className="text-gray-400">Manage your account and application preferences</p>
          </div>

          {/* Settings Tabs */}
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600">
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-purple-600">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="appearance" className="data-[state=active]:bg-purple-600">
                <Palette className="w-4 h-4 mr-2" />
                Appearance
              </TabsTrigger>
              <TabsTrigger value="preferences" className="data-[state=active]:bg-purple-600">
                <Monitor className="w-4 h-4 mr-2" />
                Preferences
              </TabsTrigger>
              <TabsTrigger value="ai" className="data-[state=active]:bg-purple-600">
                <Zap className="w-4 h-4 mr-2" />
                AI Settings
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-purple-600">
                <Shield className="w-4 h-4 mr-2" />
                Security
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Profile Information</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-white">
                        First Name
                      </Label>
                      <Input id="firstName" defaultValue="John" className="bg-gray-700 border-gray-600 text-white" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-white">
                        Last Name
                      </Label>
                      <Input id="lastName" defaultValue="Doe" className="bg-gray-700 border-gray-600 text-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="john@example.com"
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-white">
                      Bio
                    </Label>
                    <textarea
                      id="bio"
                      rows={3}
                      placeholder="Tell us about yourself..."
                      className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="timezone" className="text-white">
                        Timezone
                      </Label>
                      <Select defaultValue="utc-5">
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="utc-8">Pacific Time (UTC-8)</SelectItem>
                          <SelectItem value="utc-7">Mountain Time (UTC-7)</SelectItem>
                          <SelectItem value="utc-6">Central Time (UTC-6)</SelectItem>
                          <SelectItem value="utc-5">Eastern Time (UTC-5)</SelectItem>
                          <SelectItem value="utc+0">UTC</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language" className="text-white">
                        Language
                      </Label>
                      <Select defaultValue="en">
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="fr">Français</SelectItem>
                          <SelectItem value="de">Deutsch</SelectItem>
                          <SelectItem value="ja">日本語</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700">Save Changes</Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="mt-6">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Notification Preferences</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Project Updates</h4>
                      <p className="text-gray-400 text-sm">Get notified when your projects are processed</p>
                    </div>
                    <Switch
                      checked={notifications.projectUpdates}
                      onCheckedChange={(checked) => handleNotificationChange("projectUpdates", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">AI Suggestions</h4>
                      <p className="text-gray-400 text-sm">Receive AI-powered creative suggestions</p>
                    </div>
                    <Switch
                      checked={notifications.aiSuggestions}
                      onCheckedChange={(checked) => handleNotificationChange("aiSuggestions", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Marketing Emails</h4>
                      <p className="text-gray-400 text-sm">Updates about new features and tips</p>
                    </div>
                    <Switch
                      checked={notifications.marketingEmails}
                      onCheckedChange={(checked) => handleNotificationChange("marketingEmails", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">System Alerts</h4>
                      <p className="text-gray-400 text-sm">Important system notifications and maintenance updates</p>
                    </div>
                    <Switch
                      checked={notifications.systemAlerts}
                      onCheckedChange={(checked) => handleNotificationChange("systemAlerts", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Weekly Digest</h4>
                      <p className="text-gray-400 text-sm">Weekly summary of your creative activity</p>
                    </div>
                    <Switch
                      checked={notifications.weeklyDigest}
                      onCheckedChange={(checked) => handleNotificationChange("weeklyDigest", checked)}
                    />
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="appearance" className="mt-6">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Appearance & Theme</h3>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-white font-medium mb-2">Theme</h4>
                      <p className="text-gray-400 text-sm mb-4">Choose your preferred color scheme</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <Card
                        className={`p-4 cursor-pointer border-2 transition-colors ${
                          theme === "dark" ? "border-purple-500 bg-purple-900/20" : "border-gray-600 bg-gray-800/50"
                        }`}
                        onClick={() => handleThemeChange("dark")}
                      >
                        <div className="w-full h-16 bg-gray-900 rounded mb-2"></div>
                        <p className="text-white text-sm font-medium">Dark</p>
                        <p className="text-gray-400 text-xs">Default dark theme</p>
                      </Card>
                      <Card
                        className={`p-4 cursor-pointer border-2 transition-colors ${
                          theme === "light" ? "border-purple-500 bg-purple-900/20" : "border-gray-600 bg-gray-800/50"
                        }`}
                        onClick={() => handleThemeChange("light")}
                      >
                        <div className="w-full h-16 bg-gray-100 rounded mb-2"></div>
                        <p className="text-white text-sm font-medium">Light</p>
                        <p className="text-gray-400 text-xs">Clean light theme</p>
                      </Card>
                      <Card
                        className={`p-4 cursor-pointer border-2 transition-colors ${
                          theme === "auto" ? "border-purple-500 bg-purple-900/20" : "border-gray-600 bg-gray-800/50"
                        }`}
                        onClick={() => handleThemeChange("auto")}
                      >
                        <div className="w-full h-16 bg-gradient-to-r from-gray-900 to-gray-100 rounded mb-2"></div>
                        <p className="text-white text-sm font-medium">Auto</p>
                        <p className="text-gray-400 text-xs">Follow system</p>
                      </Card>
                    </div>
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Compact Mode</h4>
                      <p className="text-gray-400 text-sm">Reduce spacing and padding for more content</p>
                    </div>
                    <Switch
                      checked={preferences.compactMode}
                      onCheckedChange={(checked) => handlePreferenceChange("compactMode", checked)}
                    />
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="preferences" className="mt-6">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Application Preferences</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Auto-save Projects</h4>
                      <p className="text-gray-400 text-sm">Automatically save your work every 30 seconds</p>
                    </div>
                    <Switch
                      checked={preferences.autoSave}
                      onCheckedChange={(checked) => handlePreferenceChange("autoSave", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">High Quality Previews</h4>
                      <p className="text-gray-400 text-sm">
                        Use higher quality for project previews (uses more bandwidth)
                      </p>
                    </div>
                    <Switch
                      checked={preferences.highQualityPreviews}
                      onCheckedChange={(checked) => handlePreferenceChange("highQualityPreviews", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Sound Effects</h4>
                      <p className="text-gray-400 text-sm">Play sounds for notifications and interactions</p>
                    </div>
                    <Switch
                      checked={preferences.soundEffects}
                      onCheckedChange={(checked) => handlePreferenceChange("soundEffects", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Keyboard Shortcuts</h4>
                      <p className="text-gray-400 text-sm">Enable keyboard shortcuts for faster navigation</p>
                    </div>
                    <Switch
                      checked={preferences.keyboardShortcuts}
                      onCheckedChange={(checked) => handlePreferenceChange("keyboardShortcuts", checked)}
                    />
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="ai" className="mt-6">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">AI Assistant Settings</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">EMbot Assistance</h4>
                      <p className="text-gray-400 text-sm">Enable AI-powered creative assistance</p>
                    </div>
                    <Switch
                      checked={aiSettings.embotAssistance}
                      onCheckedChange={(checked) => handleAiSettingChange("embotAssistance", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Auto Code Completion</h4>
                      <p className="text-gray-400 text-sm">AI-powered code suggestions while typing</p>
                    </div>
                    <Switch
                      checked={aiSettings.autoCodeCompletion}
                      onCheckedChange={(checked) => handleAiSettingChange("autoCodeCompletion", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Smart Asset Suggestions</h4>
                      <p className="text-gray-400 text-sm">Get AI recommendations for assets and resources</p>
                    </div>
                    <Switch
                      checked={aiSettings.smartAssetSuggestions}
                      onCheckedChange={(checked) => handleAiSettingChange("smartAssetSuggestions", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">AI Content Generation</h4>
                      <p className="text-gray-400 text-sm">Allow AI to generate music, images, and video content</p>
                    </div>
                    <Switch
                      checked={aiSettings.aiContentGeneration}
                      onCheckedChange={(checked) => handleAiSettingChange("aiContentGeneration", checked)}
                    />
                  </div>
                  <Separator className="bg-gray-700" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">Context Awareness</h4>
                      <p className="text-gray-400 text-sm">AI adapts responses based on your current project</p>
                    </div>
                    <Switch
                      checked={aiSettings.contextAwareness}
                      onCheckedChange={(checked) => handleAiSettingChange("contextAwareness", checked)}
                    />
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="mt-6">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Security Settings</h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" className="text-white">
                      Current Password
                    </Label>
                    <Input id="currentPassword" type="password" className="bg-gray-700 border-gray-600 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-white">
                      New Password
                    </Label>
                    <Input id="newPassword" type="password" className="bg-gray-700 border-gray-600 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-white">
                      Confirm New Password
                    </Label>
                    <Input id="confirmPassword" type="password" className="bg-gray-700 border-gray-600 text-white" />
                  </div>
                  <Button className="bg-purple-600 hover:bg-purple-700">Update Password</Button>

                  <Separator className="bg-gray-700" />

                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Two-Factor Authentication</h4>
                    <p className="text-gray-400 text-sm">Add an extra layer of security to your account</p>
                    <Button variant="outline" className="border-gray-600 text-gray-300 hover:text-white bg-transparent">
                      Enable 2FA
                    </Button>
                  </div>

                  <Separator className="bg-gray-700" />

                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Active Sessions</h4>
                    <p className="text-gray-400 text-sm">Manage devices that are currently signed in to your account</p>
                    <Button variant="outline" className="border-gray-600 text-gray-300 hover:text-white bg-transparent">
                      View Active Sessions
                    </Button>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
