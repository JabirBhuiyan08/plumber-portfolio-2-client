'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send,  CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa6'

export default function ContactSection() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus('submitting')
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success')
      setFormData({ name: '', email: '', phone: '', service: '', message: '' })
      setTimeout(() => setFormStatus('idle'), 3000)
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone Number',
      details: ['(555) 123-4567', '(555) 987-6543'],
      link: 'tel:+15551234567',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: ['info@QuickFlowPlumbingn.com', 'support@QuickFlowPlumbingn.com'],
      link: 'mailto:info@QuickFlowPlumbingn.com',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: MapPin,
      title: 'Office Location',
      details: ['123 Plumbing Street', 'Los Angeles, CA 90001'],
      link: 'https://maps.google.com',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 8AM - 8PM', 'Saturday - Sunday: 9AM - 5PM', 'Emergency: 24/7'],
      color: 'from-purple-500 to-purple-600',
    },
  ]

  const services = [
    'Emergency Plumbing',
    'Pipe Repair',
    'Drain Cleaning',
    'Water Heater Service',
    'Leak Detection',
    'Bathroom Remodeling',
    'Gas Line Repair',
    'Sewer Line Service',
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-amber-50 rounded-full px-4 py-1.5 border border-amber-200">
              <Phone size={14} className="text-amber-500" />
              <span className="text-amber-600 text-sm font-medium">Get In Touch</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gray-800">Contact </span>
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              QuickFlow Plumbing
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Have a plumbing issue? We're here to help 24/7. Reach out to us anytime!
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <Card 
              key={index}
              className="group bg-white border border-gray-100 hover:border-amber-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className={`inline-flex p-3 bg-gradient-to-br ${info.color} rounded-xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600 text-sm mb-1">
                    {detail}
                  </p>
                ))}
                {info.link && (
                  <Link 
                    href={info.link}
                    className="inline-block mt-3 text-amber-600 text-sm hover:text-amber-700 font-medium"
                  >
                    Get Directions →
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Form & Map Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <Card className="bg-white border border-gray-100 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Send Us a Message</h3>
              <p className="text-gray-500 mb-6">Fill out the form below and we'll get back to you within 24 hours</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Needed *
                    </label>
                    <select
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition resize-none"
                    placeholder="Please describe your plumbing issue..."
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-amber-500 text-white hover:bg-amber-600 shadow-lg transition-all duration-300"
                >
                  {formStatus === 'submitting' ? (
                    <>Sending...</>
                  ) : formStatus === 'success' ? (
                    <>✓ Message Sent Successfully!</>
                  ) : formStatus === 'error' ? (
                    <>✗ Failed to Send</>
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                {formStatus === 'success' && (
                  <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                    <CheckCircle size={18} />
                    <span className="text-sm">Thank you! We'll contact you shortly.</span>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                    <AlertCircle size={18} />
                    <span className="text-sm">Something went wrong. Please try again.</span>
                  </div>
                )}
              </form>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-center text-gray-600 text-sm mb-4">Connect with us on social media</p>
                <div className="flex justify-center gap-4">
                  <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    <FaFacebook size={20} className="text-gray-600 hover:text-amber-600" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    <FaTwitter size={20} className="text-gray-600 hover:text-amber-600" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    <FaInstagram size={20} className="text-gray-600 hover:text-amber-600" />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    <FaLinkedin size={20} className="text-gray-600 hover:text-amber-600" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map & Emergency Section */}
          <div className="space-y-6">
            {/* Map */}
            <Card className="bg-white border border-gray-100 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gray-200 h-64 flex items-center justify-center">
                  {/* Replace with actual Google Maps embed */}
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-amber-400 mx-auto mb-2" />
                    <p className="text-gray-500">Interactive Map Will Load Here</p>
                    <p className="text-sm text-gray-400">123 Plumbing Street, Los Angeles, CA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Banner */}
            <Card className="bg-gradient-to-r from-amber-500 to-amber-600 border-none shadow-lg">
              <CardContent className="p-8 text-center text-white">
                <Phone className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Emergency Plumbing?</h3>
                <p className="text-amber-100 mb-4">Available 24/7 for urgent plumbing issues</p>
                <a 
                  href="tel:+15551234567"
                  className="inline-flex items-center gap-2 bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  <Phone size={18} />
                  <span>Call Now: (555) 123-4567</span>
                </a>
                <p className="text-xs text-amber-100 mt-4">Response time: Within 30-60 minutes</p>
              </CardContent>
            </Card>

            {/* Business Hours Card */}
            <Card className="bg-white border border-gray-100 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-amber-500" />
                  <h3 className="text-lg font-semibold text-gray-800">Business Hours</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="text-gray-800 font-medium">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="text-gray-800 font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="text-gray-800 font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-100">
                    <span className="text-amber-600 font-semibold">Emergency Service</span>
                    <span className="text-amber-600 font-semibold">24/7 Available</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-800 mb-1">Do you offer free estimates?</p>
              <p className="text-sm text-gray-600">Yes, all estimates are completely free!</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-800 mb-1">Are you licensed and insured?</p>
              <p className="text-sm text-gray-600">Absolutely, fully licensed and insured.</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-800 mb-1">Do you handle emergencies?</p>
              <p className="text-sm text-gray-600">24/7 emergency service available.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}