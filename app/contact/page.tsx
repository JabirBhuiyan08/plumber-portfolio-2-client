'use client'

import { useState } from 'react'
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin,
  FaCheckCircle, FaExclamationCircle, FaPaperPlane,
  FaWrench, FaShieldAlt, FaTruck, FaStar
} from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export default function ContactPage() {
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
     
     try {
       const response = await fetch(process.env.NEXT_PUBLIC_BACKEND_URL + '/api/contact', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify(formData),
       })

       if (!response.ok) {
         throw new Error('Network response was not ok')
       }

       // Assuming the API returns a success response
       setFormData({ name: '', email: '', phone: '', service: '', message: '' })
       setFormStatus('success')
       setTimeout(() => setFormStatus('idle'), 3000)
     } catch (error) {
       console.error('Error submitting form:', error)
       setFormStatus('error')
       setTimeout(() => setFormStatus('idle'), 3000)
     }
   }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Phone Number',
      details: ['(555) 123-4567', '(555) 987-6543'],
      link: 'tel:+15551234567',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaEnvelope,
      title: 'Email Address',
      details: ['info@QuickFlowPlumbingn.com', 'support@QuickFlowPlumbingn.com'],
      link: 'mailto:info@QuickFlowPlumbingn.com',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Office Location',
      details: ['123 Plumbing Street', 'Los Angeles, CA 90001'],
      link: 'https://maps.google.com',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      details: ['Mon-Fri: 8AM - 8PM', 'Sat-Sun: 9AM - 5PM', 'Emergency: 24/7'],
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
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-amber-500/20 rounded-full px-4 py-1.5 border border-amber-500/40">
              <FaPhone size={14} className="text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">Get In Touch</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact <span className="text-amber-500">QuickFlow Plumbing</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Have a plumbing issue? We're here to help 24/7. Reach out to us anytime!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                        <FaPaperPlane className="mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>

                  {formStatus === 'success' && (
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <FaCheckCircle />
                      <span className="text-sm">Thank you! We'll contact you shortly.</span>
                    </div>
                  )}

                  {formStatus === 'error' && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                      <FaExclamationCircle />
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

            {/* Right Side Content */}
            <div className="space-y-6">
              {/* Map */}
              <Card className="bg-white border border-gray-100 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-64 flex items-center justify-center">
                    <div className="text-center">
                      <FaMapMarkerAlt className="w-12 h-12 text-amber-400 mx-auto mb-2" />
                      <p className="text-gray-500">Interactive Map Will Load Here</p>
                      <p className="text-sm text-gray-400">123 Plumbing Street, Los Angeles, CA</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Banner */}
              <Card className="bg-gradient-to-r from-amber-500 to-amber-600 border-none shadow-lg">
                <CardContent className="p-8 text-center text-white">
                  <FaPhone className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Emergency Plumbing?</h3>
                  <p className="text-amber-100 mb-4">Available 24/7 for urgent plumbing issues</p>
                  <a 
                    href="tel:+15551234567"
                    className="inline-flex items-center gap-2 bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    <FaPhone />
                    <span>Call Now: (555) 123-4567</span>
                  </a>
                  <p className="text-xs text-amber-100 mt-4">Response time: Within 30-60 minutes</p>
                </CardContent>
              </Card>

              {/* Business Hours Card */}
              <Card className="bg-white border border-gray-100 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FaClock className="w-6 h-6 text-amber-500" />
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
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Frequently Asked <span className="text-amber-500">Questions</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our plumbing services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
              <FaWrench className="text-amber-500 mb-2" />
              <p className="font-semibold text-gray-800 mb-1">Do you offer free estimates?</p>
              <p className="text-sm text-gray-600">Yes, all estimates are completely free!</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
              <FaShieldAlt className="text-amber-500 mb-2" />
              <p className="font-semibold text-gray-800 mb-1">Are you licensed and insured?</p>
              <p className="text-sm text-gray-600">Absolutely, fully licensed and insured.</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
              <FaTruck className="text-amber-500 mb-2" />
              <p className="font-semibold text-gray-800 mb-1">Do you handle emergencies?</p>
              <p className="text-sm text-gray-600">24/7 emergency service available.</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
              <FaStar className="text-amber-500 mb-2" />
              <p className="font-semibold text-gray-800 mb-1">What areas do you serve?</p>
              <p className="text-sm text-gray-600">Greater Los Angeles metropolitan area.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need Immediate Plumbing Assistance?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Don't wait until a small problem becomes a big issue. Contact us now!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-amber-500 text-white hover:bg-amber-600">
              <a href="tel:+15551234567" className="flex items-center gap-2">
                <FaPhone />
                <span>Call Emergency Line</span>
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white">
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}