import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, } from 'lucide-react'
import { Fa0, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa6'

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                QuickFlow Plumbing
              </span>
            </h3>
            <p className="text-gray-400 mb-4">
              Professional plumbing services you can trust. Available 24/7 for emergencies.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 hover:text-amber-400 transition-colors cursor-pointer">Emergency Plumbing</li>
              <li className="text-gray-400 hover:text-amber-400 transition-colors cursor-pointer">Drain Cleaning</li>
              <li className="text-gray-400 hover:text-amber-400 transition-colors cursor-pointer">Pipe Repair</li>
              <li className="text-gray-400 hover:text-amber-400 transition-colors cursor-pointer">Water Heater Installation</li>
              <li className="text-gray-400 hover:text-amber-400 transition-colors cursor-pointer">Leak Detection</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-amber-400 mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 group">
                <Phone size={18} className="text-amber-400 mt-1 group-hover:scale-110 transition-transform" />
                <span className="text-gray-400 group-hover:text-amber-400 transition-colors cursor-pointer">(555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3 group">
                <Mail size={18} className="text-amber-400 mt-1 group-hover:scale-110 transition-transform" />
                <span className="text-gray-400 group-hover:text-amber-400 transition-colors cursor-pointer">info@QuickFlowPlumbingn.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-amber-400 mt-1" />
                <span className="text-gray-400">123 Plumbing St, City, State 12345</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-amber-400 mt-1" />
                <span className="text-gray-400">24/7 Emergency Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-500/20 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} QuickFlow Plumbing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}