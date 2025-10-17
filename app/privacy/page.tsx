import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy — Luxerram',
  description: 'Privacy policy for Luxerram creative agency',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-luxury-white">
      {/* Header */}
      <header className="border-b border-luxury-black/10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="font-playfair text-4xl tracking-widest hover:text-luxury-gold transition-colors">
            LUXERRAM
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="py-20 px-4">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <h1 className="font-playfair text-6xl mb-8">Privacy Policy</h1>
          
          <p className="text-luxury-black/70 text-xl mb-12">
            Last updated: October 2025
          </p>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Introduction</h2>
            <p>
              Luxerram ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. 
              This privacy policy explains how we collect, use, and safeguard your information when you visit our website 
              or use our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Information We Collect</h2>
            <p>We collect the following types of information:</p>
            <ul>
              <li>
                <strong>Personal Information:</strong> Name, email address, phone number, and company name when you 
                submit our contact form or use our AI consultation service.
              </li>
              <li>
                <strong>Business Information:</strong> Information about your sector, goals, budget, and business 
                challenges when using our AI consultation service.
              </li>
              <li>
                <strong>Technical Information:</strong> IP address, browser type, device information, and usage data 
                collected through cookies and analytics.
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Respond to your inquiries and provide requested services</li>
              <li>Generate AI-powered strategic recommendations through our İştişare Assistant</li>
              <li>Send you relevant information about our services</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Data Storage and Security</h2>
            <p>
              Your data is stored securely in our MongoDB database with industry-standard encryption. We implement 
              appropriate technical and organizational measures to protect your personal information against unauthorized 
              access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul>
              <li>
                <strong>OpenAI:</strong> To provide AI-powered consultation services. Your business information is 
                processed by OpenAI's GPT-4 API according to their privacy policy.
              </li>
              <li>
                <strong>MongoDB:</strong> For secure data storage.
              </li>
              <li>
                <strong>Google Analytics:</strong> For website analytics (optional, can be disabled via cookie preferences).
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Your Rights</h2>
            <p>Under GDPR and Turkish data protection laws, you have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to data processing</li>
              <li>Request data portability</li>
            </ul>
            <p>
              To exercise these rights, please contact us at{' '}
              <a href="mailto:info@luxerram.com" className="text-luxury-gold hover:underline">
                info@luxerram.com
              </a>
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Cookies</h2>
            <p>
              We use cookies and similar tracking technologies to enhance your browsing experience and analyze website 
              traffic. You can control cookies through your browser settings.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. The latest version will always be available on this page 
              with the updated date at the top.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-playfair text-3xl mb-4">Contact Us</h2>
            <p>
              If you have any questions about this privacy policy or our data practices, please contact us:
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:info@luxerram.com" className="text-luxury-gold hover:underline">
                info@luxerram.com
              </a>
              <br />
              <strong>Location:</strong> Ankara, Turkey
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-luxury-black/10 py-8 px-4 mt-20">
        <div className="max-w-4xl mx-auto text-center text-luxury-black/50 text-sm">
          <p>© {new Date().getFullYear()} Luxerram. All rights reserved.</p>
          <div className="mt-4">
            <Link href="/" className="hover:text-luxury-gold transition-colors mr-6">
              Home
            </Link>
            <Link href="/terms" className="hover:text-luxury-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

