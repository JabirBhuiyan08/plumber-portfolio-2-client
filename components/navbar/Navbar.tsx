'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/blogs', label: 'Blogs' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === path
    }
    return pathname?.startsWith(path)
  }

  return (
    <nav className="bg-gray-900/95 backdrop-blur-sm border-b border-amber-500/20 sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group flex-shrink-0">
            <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300">🔧</span>
            <div className="flex items-baseline">
              <span className="font-bold text-lg sm:text-xl bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent whitespace-nowrap">
                QuickFlow
              </span>
              <span className="font-semibold text-gray-400 text-sm sm:text-base ml-1 hidden xs:inline">
                Plumbing
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-gray-300 hover:text-amber-400 transition-all duration-200 font-medium hover:scale-105 group text-sm xl:text-base whitespace-nowrap ${
                  isActive(link.href) 
                    ? 'text-amber-400' 
                    : ''
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-400 rounded-full"></span>
                )}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* Rating Badge */}
            <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-1.5 rounded-full border border-amber-500/20">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="text-xs text-amber-400 ml-1">5.0</span>
            </div>
            
            <Button asChild className="bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold whitespace-nowrap text-sm">
              <a href="tel:+1234567890" className="flex items-center space-x-2">
                <Phone size={16} className="hidden xl:inline" />
                <Phone size={14} className="xl:hidden" />
                <span className="hidden sm:inline">Emergency: (555) 123-4567</span>
                <span className="sm:hidden">Call Now</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-amber-400 focus:outline-none transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 pt-2 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-2.5 transition-colors duration-200 text-base ${
                  isActive(link.href)
                    ? 'text-amber-400 font-medium'
                    : 'text-gray-300 hover:text-amber-400'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="ml-2 text-amber-400">•</span>
                )}
              </Link>
            ))}
            
            <div className="flex items-center gap-1 bg-amber-500/10 px-3 py-2 rounded-full border border-amber-500/20 w-fit">
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <span className="text-sm text-amber-400 ml-2 font-medium">5.0 Rating</span>
            </div>
            
            <Button asChild className="w-full bg-amber-500 text-gray-900 hover:bg-amber-400 transition-all duration-300 font-semibold py-2.5">
              <a href="tel:+1234567890" className="flex items-center justify-center space-x-2">
                <Phone size={18} />
                <span>Call Now: (555) 123-4567</span>
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}