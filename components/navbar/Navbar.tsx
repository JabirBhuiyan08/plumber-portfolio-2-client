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
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🔧</span>
            <div>
              <span className="font-bold text-xl bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                QuickFlow
              </span>
              <span className="font-semibold text-gray-400 ml-1">Plumbing</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-gray-300 hover:text-amber-400 transition-all duration-200 font-medium hover:scale-105 group ${
                  isActive(link.href) 
                    ? 'text-amber-400' 
                    : ''
                }`}
              >
                {link.label}
                {/* Active indicator */}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-amber-400 rounded-full"></span>
                )}
                {/* Hover indicator */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* Rating Badge */}
            <div className="flex items-center gap-1 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="text-xs text-amber-400 ml-1">5.0</span>
            </div>
            
            <Button asChild className="bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold">
              <a href="tel:+1234567890" className="flex items-center space-x-2">
                <Phone size={18} />
                <span>Emergency: (555) 123-4567</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-amber-400 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-2 transition-colors duration-200 ${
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
            
            <div className="flex items-center gap-1 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20 w-fit">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="text-xs text-amber-400 ml-1">5.0 Rating</span>
            </div>
            
            <Button asChild className="w-full bg-amber-500 text-gray-900 hover:bg-amber-400 transition-all duration-300 font-semibold">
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