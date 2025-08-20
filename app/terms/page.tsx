import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-6 py-6">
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

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Card className="feature-panel p-8">
          <h1 className="text-4xl font-serif font-bold text-white mb-6">Terms of Service</h1>
          <p className="text-gray-400 mb-8">
            Welcome to EziMake HUB, the comprehensive creative platform. This page explains the terms by which you may
            use our services.
          </p>

          <div className="prose prose-invert max-w-none">
            <div className="space-y-8 text-gray-300">
              <section>
                <p className="text-lg leading-relaxed">
                  Welcome to EziMake HUB, the website and creative platform of EziMake HUB LLC ("EziMake HUB," "we," or
                  "us"). This page explains the terms by which you may use our online services, website, and creative
                  tools provided on or in connection with the service (collectively the "Service"). By accessing or
                  using the Service, you signify that you have read, understood, and agree to be bound by this Terms of
                  Service Agreement ("Agreement").
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">1. Use of Our Service</h2>
                <p className="mb-4">
                  EziMake HUB provides an online creative platform for web development, game creation, music production,
                  and film editing with AI assistance.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">A. Eligibility</h3>
                <p className="mb-4">
                  You must be 16 years or older to use the Services. If you are less than 18 years of age, please ask
                  your parent or legal guardian to review and agree to these terms before you use any part of the
                  Services.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">B. EziMake HUB Service</h3>
                <p className="mb-4">
                  Subject to the terms and conditions of this Agreement, you are hereby granted a non-exclusive,
                  limited, non-transferable license to use the Service for your creative projects. EziMake HUB reserves
                  all rights not expressly granted herein.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">C. User Accounts</h3>
                <p className="mb-4">
                  Your EziMake HUB account gives you access to creative tools and AI assistance. You are solely
                  responsible for the activity that occurs on your account and must keep your account password secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">
                  2. Creative Content and Intellectual Property
                </h2>
                <p className="mb-4">
                  You retain ownership of creative works you create using our platform, including games, music, films,
                  and other content ("User Content"). However, by using the Service, you grant us certain rights as
                  outlined below.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">A. Your Creative Works</h3>
                <p className="mb-4">
                  You own the creative content you produce using EziMake HUB tools. We claim no ownership rights over
                  User Content created by you. However, you grant us a limited license to host, display, and distribute
                  your content as necessary to provide the Service.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">B. AI-Generated Content</h3>
                <p className="mb-4">
                  Content generated with the assistance of our AI tools (EMbot) is considered collaborative work between
                  you and our AI system. You maintain primary ownership while granting us rights to improve our AI
                  capabilities.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">3. Subscription Services</h2>
                <p className="mb-4">
                  EziMake HUB offers different subscription tiers with varying features and usage limits.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">A. Free Plan</h3>
                <p className="mb-4">
                  The free plan includes limited daily usage (3.5 hours), basic creation tools, and restricted AI
                  assistance. Guest mode provides even more limited access.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">B. Premium and Enterprise Plans</h3>
                <p className="mb-4">
                  Paid plans remove usage limits, unlock full AI capabilities, and provide additional features.
                  Subscription fees are billed monthly or annually as selected.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">C. Payment and Refunds</h3>
                <p className="mb-4">
                  We accept payments via PayPal and MoneyGram. Subscriptions auto-renew unless cancelled. Refunds are
                  provided in accordance with our refund policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">4. Acceptable Use</h2>
                <p className="mb-4">
                  You agree not to use the Service for any unlawful purpose or in any way that could damage, disable, or
                  impair the Service. Prohibited activities include:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Creating content that infringes on others' intellectual property rights</li>
                  <li>Using the Service to create harmful, offensive, or illegal content</li>
                  <li>Attempting to reverse engineer or hack our AI systems</li>
                  <li>Sharing account credentials or circumventing usage limits</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">5. AI Assistant (EMbot) Terms</h2>
                <p className="mb-4">
                  Our AI assistant EMbot is provided to enhance your creative process. While we strive for accuracy,
                  AI-generated suggestions and content may not always be perfect. You are responsible for reviewing and
                  validating all AI-generated content before use.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">6. Limitation of Liability</h2>
                <p className="mb-4">
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL EZIMAKE HUB BE LIABLE FOR ANY
                  INDIRECT, PUNITIVE, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR EXEMPLARY DAMAGES ARISING OUT OF OR RELATING
                  TO THE USE OF THE SERVICE.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">7. Changes to Terms</h2>
                <p className="mb-4">
                  EziMake HUB may modify these terms from time to time. We will notify users of material changes via
                  email or platform notifications. Continued use of the Service after changes constitutes acceptance of
                  the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">8. Contact Information</h2>
                <p className="mb-4">
                  For questions about these Terms of Service, please contact us through our support center or at:
                </p>
                <p className="mb-4">
                  EziMake HUB LLC
                  <br />
                  Legal Department
                  <br />
                  Email: legal@ezimakehub.com
                </p>
              </section>

              <p className="text-sm text-gray-500 mt-8">This Agreement was last modified on December 8th, 2024.</p>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
