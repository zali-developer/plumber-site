'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X, Droplets, ChevronDown } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      {/* Emergency top bar */}
      <div className="bg-orange-500 text-white text-center text-sm py-2 px-4 font-medium">
        <span className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          24/7 Emergency Callouts Available &mdash; Call Now:{' '}
          <a href="tel:07700000000" className="font-bold underline underline-offset-2 hover:no-underline">
            07700 000000
          </a>
        </span>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-navy-950/98 backdrop-blur-md shadow-xl shadow-navy-950/20'
            : 'bg-navy-950'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center group-hover:bg-orange-400 transition-colors duration-200 shadow-lg shadow-orange-500/30">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <div className="text-white font-extrabold text-base md:text-lg leading-none">
                  Worsley Plumbing
                </div>
                <div className="text-orange-400 text-xs font-semibold tracking-widest uppercase leading-none mt-0.5">
                  &amp; Heating
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-sm ${
                    pathname === link.href
                      ? 'text-white after:!w-full'
                      : 'text-white/70'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA Phone */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:07700000000"
                className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-5 py-2.5 transition-all duration-200 group shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
              >
                <div className="relative">
                  <Phone className="w-4 h-4" />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-white rounded-full animate-pulse"></span>
                </div>
                <div>
                  <div className="text-xs font-medium text-orange-200 leading-none mb-0.5">Call us now</div>
                  <div className="text-base font-extrabold leading-none tracking-tight">07700 000000</div>
                </div>
              </a>
            </div>

            {/* Mobile: phone + hamburger */}
            <div className="flex md:hidden items-center gap-3">
              <a
                href="tel:07700000000"
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg px-3 py-2 transition-colors duration-200"
                aria-label="Call us"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-bold">07700 000000</span>
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-white hover:bg-navy-800 transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-navy-900 border-t border-navy-800 px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors duration-150 ${
                  pathname === link.href
                    ? 'bg-navy-800 text-white'
                    : 'text-white/70 hover:bg-navy-800 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-navy-800">
              <a
                href="tel:07700000000"
                className="flex items-center justify-center gap-2 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl transition-colors duration-200 mt-2"
              >
                <Phone className="w-4 h-4" />
                Call 07700 000000
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
