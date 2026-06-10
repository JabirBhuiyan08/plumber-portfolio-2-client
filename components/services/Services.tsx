import { Wrench, Droplets, Flame, AlertTriangle, ArrowRight, Shield, Clock, CheckCircle, Star, Phone } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const services = [
  {
    icon: Wrench,
    title: 'Pipe Repair & Replacement',
    description: 'Expert repair and replacement of damaged pipes, including burst pipes and leaks.',
    features: ['Same-day service', 'Quality parts', 'Warranty included'],
  },
  {
    icon: Droplets,
    title: 'Drain Cleaning',
    description: 'Professional drain cleaning services to clear clogs and keep your pipes flowing.',
    features: ['Hydro-jetting', 'Camera inspection', 'Preventive maintenance'],
  },
  {
    icon: Flame,
    title: 'Water Heater Services',
    description: 'Installation, repair, and maintenance of tank and tankless water heaters.',
    features: ['Tank & tankless', 'Energy efficient', 'Emergency repair'],
  },
  {
    icon: AlertTriangle,
    title: 'Emergency Plumbing',
    description: '24/7 emergency response for urgent plumbing issues like floods and gas leaks.',
    features: ['24/7 availability', '30-min response', 'No overtime fees'],
  },
]

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Decorative Line */}
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-12 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-amber-100 rounded-full px-4 py-1.5 border border-amber-200 shadow-sm">
              <Shield size={14} className="text-amber-600" />
              <span className="text-amber-700 text-sm font-medium">Licensed & Insured</span>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            <span className="text-gray-800">Professional </span>
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Plumbing Services
            </span>
          </h2>
          
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Quality workmanship backed by years of experience and thousands of satisfied customers
          </p>
          
          {/* Trust Badge */}
          <div className="flex justify-center mt-6">
            <div className="inline-flex items-center gap-2 bg-amber-50 rounded-full px-4 py-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm text-gray-600">Rated 4.9/5 by 500+ customers</span>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group border border-gray-100 hover:border-amber-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-white"
            >
              <CardHeader>
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                  <div className="relative mb-4 p-3 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-12 h-12 text-amber-600" />
                  </div>
                </div>
                <CardTitle className="text-gray-800 text-xl mb-2 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-500 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2 pt-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle size={14} className="text-amber-500 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4">
                    <Button 
                      asChild 
                      className="w-full bg-amber-500 text-white hover:bg-amber-600 shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <Link href="/contact" className="flex items-center justify-center gap-2">
                        <Phone size={16} />
                        <span>Get Free Quote</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Emergency Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 border border-amber-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 rounded-full">
                <AlertTriangle className="w-8 h-8 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Emergency Plumbing?</h3>
                <p className="text-gray-600">We're available 24/7 for urgent repairs</p>
              </div>
            </div>
            <Button asChild size="lg" className="bg-amber-500 text-white hover:bg-amber-600 shadow-lg">
              <a href="tel:+1234567890" className="flex items-center gap-2">
                <Phone size={18} />
                <span>Call (555) 123-4567 Now</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}