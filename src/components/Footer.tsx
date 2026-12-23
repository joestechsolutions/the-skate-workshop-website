import Link from 'next/link'
import Image from 'next/image'
import { Wrench, Target, MapPin, Utensils, Flag } from 'lucide-react'
import StoreButtons from '@/components/StoreButtons'

export default function Footer() {
  return (
    <footer className="bg-background border-t border-line">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <Image
                  src="/images/logo/tsw-logo.png?v=3"
                  alt="The Skate Workshop App Logo"
                  width={56}
                  height={56}
                  className="object-contain w-full h-full antialiased"
                  quality={100}
                  style={{
                    imageRendering: 'crisp-edges',
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale'
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading text-white antialiased" style={{
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale',
                  textRendering: 'optimizeLegibility'
                }}>THE SKATE WORKSHOP</span>
                <span className="text-sm text-white/60 font-body antialiased" style={{
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale'
                }}>Expert Mobile Training</span>
              </div>
            </div>
            <p className="text-ink-muted text-sm font-body">
              Mobile skateboarding coaching app from coach Willy Santos
            </p>
            <h3 className="font-heading text-white mt-6 mb-4">Get the app</h3>
            <StoreButtons size="sm" />
            <a
              href="https://www.instagram.com/theskateworkshop.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Skate Workshop on Instagram"
              className="mt-4 -ml-2.5 inline-flex h-11 w-11 items-center justify-center text-ink-muted hover:text-white transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-heading text-white mb-4">Platform</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/features" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/download" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Get the app
                </Link>
              </li>
            </ul>
          </div>

          {/* Coaches */}
          <div>
            <h3 className="font-heading text-white mb-4">For Coaches</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/coaches" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Join Our Network
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-ink-muted hover:text-white transition-colors text-sm">
                  About Willy Santos
                </Link>
              </li>
              <li>
                <Link 
                  href="https://willysworkshop.com/" 
                  className="text-ink-muted hover:text-white transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Willy's Skateboard Shop
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/delete-account" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Delete Your Account
                </Link>
              </li>
              <li className="pt-2 border-t border-line">
                <a href="mailto:privacy@theskateworkshop.app" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Privacy Inquiries
                </a>
              </li>
              <li>
                <a href="mailto:legal@theskateworkshop.app" className="text-ink-muted hover:text-white transition-colors text-sm">
                  Legal Inquiries
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line">
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-4 text-center">Follow Willy's Ecosystem</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://www.instagram.com/willysworkshop/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-white hover:underline decoration-brand-primary underline-offset-2 transition-colors text-sm flex items-center gap-2"
              >
                <Wrench size={16} /> Willy's Workshop
              </a>
              <a
                href="https://www.instagram.com/skate_warz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-white hover:underline decoration-brand-primary underline-offset-2 transition-colors text-sm flex items-center gap-2"
              >
                <Target size={16} /> Skate Warz
              </a>
              <a
                href="https://www.instagram.com/couchcurbs/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-white hover:underline decoration-brand-primary underline-offset-2 transition-colors text-sm flex items-center gap-2"
              >
                <MapPin size={16} /> Couch Curbs
              </a>
              <a
                href="https://www.instagram.com/kaintayoday/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-white hover:underline decoration-brand-primary underline-offset-2 transition-colors text-sm flex items-center gap-2"
              >
                <Utensils size={16} /> Kain Tayo Day
              </a>
              <a
                href="https://www.instagram.com/commission_skateboard_france/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-white hover:underline decoration-brand-primary underline-offset-2 transition-colors text-sm flex items-center gap-2"
              >
                <Flag size={16} /> Commission Skateboard France
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-ink-muted text-sm">
              © {new Date().getFullYear()} The Skate Workshop App. All rights reserved.
            </p>
            <p className="text-ink-muted text-sm">
              Powered by Joe's Tech Solutions LLC
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
