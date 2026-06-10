import { Shield, Clock, ThumbsUp, Wrench, Truck, DollarSign, Award, Users, Phone, Star, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function WhyChooseUs() {
  const features = [
    {
      icon: Clock,
      title: '24/7 Emergency Service',
      description: 'Round-the-clock availability for all your plumbing emergencies',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed, bonded, and insured for your peace of mind',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Truck,
      title: 'Fast Response Time',
      description: 'Arrive within 60 minutes for all emergency calls',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: DollarSign,
      title: 'Fair & Transparent Pricing',
      description: 'Upfront quotes with no hidden fees or surprises',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Award,
      title: 'Certified Professionals',
      description: 'Highly trained and certified master plumbers',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: ThumbsUp,
      title: 'Satisfaction Guaranteed',
      description: '100% satisfaction guarantee on all our work',
      color: 'from-teal-500 to-teal-600',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-amber-500/10 rounded-full px-4 py-1.5 border border-amber-500/20 backdrop-blur-sm">
              <Star size={14} className="text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">Why Choose Us</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Why </span>
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Choose QuickFlow?
            </span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            We set the standard for excellence in plumbing services
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 bg-gradient-to-br ${feature.color} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-amber-400 mb-2">5000+</div>
            <div className="text-gray-300 text-sm">Happy Customers</div>
          </div>
          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-amber-400 mb-2">15+</div>
            <div className="text-gray-300 text-sm">Years Experience</div>
          </div>
          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-amber-400 mb-2">98%</div>
            <div className="text-gray-300 text-sm">Customer Satisfaction</div>
          </div>
          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="text-3xl font-bold text-amber-400 mb-2">24/7</div>
            <div className="text-gray-300 text-sm">Emergency Support</div>
          </div>
        </div>

        {/* Main Highlight Section */}
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-8 border border-amber-500/20 mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/20 rounded-full px-3 py-1">
                <span className="text-amber-400 text-sm font-medium">Our Promise</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                We're Not Happy Until You're Happy
              </h3>
              <p className="text-gray-300">
                Your satisfaction is our top priority. We go above and beyond to ensure every job is done right, 
                on time, and within budget. Our commitment to quality and customer service sets us apart.
              </p>
              <div className="flex items-center gap-2 pt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                ))}
                <span className="text-white ml-2 font-semibold">4.9/5 from 500+ reviews</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <CheckCircle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Free Estimates</div>
                <div className="text-gray-400 text-sm">No obligation quotes</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <CheckCircle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Same-Day Service</div>
                <div className="text-gray-400 text-sm">Available when you need us</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <CheckCircle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Warranty Included</div>
                <div className="text-gray-400 text-sm">On all parts and labor</div>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                <CheckCircle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Latest Technology</div>
                <div className="text-gray-400 text-sm">Modern equipment & tools</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Button asChild size="lg" className="bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold">
              <Link href="/contact" className="flex items-center gap-2">
                <Phone size={18} />
                <span>Get Free Quote Today</span>
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-gray-900">
              <Link href="/services" className="flex items-center gap-2">
                <Wrench size={18} />
                <span>View Our Services</span>
              </Link>
            </Button>
          </div>
          <p className="text-gray-400 text-sm mt-6">
            Join thousands of satisfied customers who trust QuickFlow Plumbing
          </p>
        </div>
      </div>
    </section>
  )
}