import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PrivacyPolicyPage() {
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
          <h1 className="text-4xl font-serif font-bold text-white mb-6">Privacy Policy</h1>
          <p className="text-gray-400 mb-8">This Policy was last updated December 8, 2024.</p>

          <div className="prose prose-invert max-w-none">
            <div className="space-y-8 text-gray-300">
              <section>
                <p className="text-lg leading-relaxed">
                  EziMake HUB LLC ("EziMake HUB," "we," "our," or "us") is committed to protecting your privacy. Our
                  Privacy Policy explains how we collect, use, disclose, and protect information about you or associated
                  with you ("personal information"), and your choices about the collection and use of your information.
                  This Privacy Policy applies to the online services offered by EziMake HUB such as our website at
                  ezimakehub.com, our creative platform, and any other online service location that makes this Privacy
                  Policy available to you.
                </p>
                <p className="mt-4">
                  By using the Service, you agree to our Terms of Use and consent to our collection, use and disclosure
                  practices, and other activities as described in this Privacy Policy. If you do not agree and consent,
                  discontinue use of the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Information Collection</h2>
                <p className="mb-4">
                  This section discusses what type of information is collected. This includes categories of information
                  that (1) you provide to us directly, (2) is collected by us automatically, and (3) we receive from
                  third-party sources.
                </p>

                <h3 className="text-xl font-semibold text-white mb-3">1. Information You Provide Directly to Us</h3>
                <p className="mb-4">
                  You can browse our site without providing personal information, but you must register in order to
                  access most of the features of Service. The following are categories of information we collect
                  directly from you:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>
                    <strong>Contact Data:</strong> including your first and last name, email address, postal address,
                    and phone number.
                  </li>
                  <li>
                    <strong>Account Credentials:</strong> including your username, password, and authentication
                    information.
                  </li>
                  <li>
                    <strong>Creative Content:</strong> including games, music, films, and other creative works you
                    create using our platform.
                  </li>
                  <li>
                    <strong>Profile Data:</strong> including your interests, preferences, and creative portfolio.
                  </li>
                  <li>
                    <strong>Billing Data:</strong> including payment information necessary to process your
                    subscriptions.
                  </li>
                </ul>

                <h3 className="text-xl font-semibold text-white mb-3">2. Information Collected Automatically</h3>
                <p className="mb-4">We automatically collect information when you use the Service, including:</p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>
                    <strong>Service Use Data:</strong> including features you use, projects you create, and time spent
                    on the platform.
                  </li>
                  <li>
                    <strong>Device Data:</strong> including device type, browser, operating system, and IP address.
                  </li>
                  <li>
                    <strong>Location Data:</strong> including general location information derived from IP address.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Use of Information</h2>
                <p className="mb-4">We use collected information for business purposes including:</p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>Operating and maintaining our creative platform and services</li>
                  <li>Providing AI-powered assistance through EMbot</li>
                  <li>Processing payments and managing subscriptions</li>
                  <li>Improving our web/game creation, music production, and film editing tools</li>
                  <li>Communicating with you about updates and new features</li>
                  <li>Preventing fraud and ensuring platform security</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Sharing of Information</h2>
                <p className="mb-4">We share information in accordance with this Privacy Policy:</p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>
                    <strong>Service Providers:</strong> We share information with entities that process information on
                    our behalf for payment processing, analytics, and technical support.
                  </li>
                  <li>
                    <strong>Public Content:</strong> Creative works you choose to make public through our platform may
                    be visible to other users.
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> We may share information to comply with legal obligations or
                    protect our rights and users' safety.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Your Rights and Choices</h2>
                <p className="mb-4">You have rights regarding your personal information:</p>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  <li>
                    <strong>Account Information:</strong> You may access and update your account information through
                    your profile settings.
                  </li>
                  <li>
                    <strong>Creative Content:</strong> You maintain ownership of creative works you create on our
                    platform.
                  </li>
                  <li>
                    <strong>Communications:</strong> You can opt-out of promotional emails through your account
                    settings.
                  </li>
                  <li>
                    <strong>Data Deletion:</strong> You may request deletion of your personal information, subject to
                    legal requirements.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Data Security</h2>
                <p className="mb-4">
                  EziMake HUB uses commercially reasonable security safeguards to protect your information. However, no
                  security system is impenetrable, and we cannot guarantee absolute security. We will notify users of
                  any data breaches in accordance with applicable laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Children's Privacy</h2>
                <p className="mb-4">
                  Our Service is not directed at children under 13, and we do not knowingly collect personal information
                  from children under 13. If you believe we have collected information from a child under 13, please
                  contact us immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">Contact Us</h2>
                <p className="mb-4">
                  If you have questions about this Privacy Policy, please contact us through our support center or at:
                </p>
                <p className="mb-4">
                  EziMake HUB LLC
                  <br />
                  Privacy Department
                  <br />
                  Email: privacy@ezimakehub.com
                </p>
              </section>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
