import { CheckCircle, Award, Users, Clock, ThumbsUp, Shield, Wrench, Calendar, Star, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import plumber from '@/assets/plumber.jpg'
import Image from 'next/image'

export default function About() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-amber-100 rounded-full px-4 py-1.5 border border-amber-300">
              <Shield size={14} className="text-amber-600" />
              <span className="text-amber-700 text-sm font-medium">Trusted Since 2010</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gray-800">About </span>
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              QuickFlow Plumbing
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Delivering excellence in plumbing services with over a decade of experience
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Side - Image with Decorative Elements */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-amber-600 rounded-2xl opacity-20 blur-lg"></div>
            <div className="relative bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl overflow-hidden shadow-xl">
              <div className="aspect-video flex items-center justify-center relative">
                <Image
                  src={plumber}
                  alt="Our Team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                {/* Decorative dots */}
                <div className="absolute top-4 left-4 w-20 h-20 bg-amber-300/20 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 right-4 w-20 h-20 bg-orange-300/20 rounded-full blur-xl"></div>
              </div>
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4 border border-amber-200">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg p-2">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-800">15+ Years</div>
                  <div className="text-sm text-gray-500">Of Excellence</div>
                </div>
              </div>
            </div>
            {/* Rating Badge */}
            <div className="absolute -top-6 -left-6 bg-white rounded-xl shadow-lg p-3 border border-amber-200">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-800">4.9/5</span>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Your Trusted Plumbing Partner
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At QuickFlow Plumbing, we understand that plumbing issues can be stressful and disruptive. 
              That's why we've built our reputation on providing fast, reliable, and professional service 
              that you can count on, day or night.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              With over a decade of experience serving our community, we've grown from a small local 
              operation to one of the most trusted plumbing companies in the region. Our commitment to 
              quality workmanship and customer satisfaction hasn't changed.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 group">
                <div className="bg-amber-100 rounded-full p-1.5 group-hover:bg-amber-500 transition-colors duration-300">
                  <CheckCircle className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-gray-700">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="bg-amber-100 rounded-full p-1.5 group-hover:bg-amber-500 transition-colors duration-300">
                  <CheckCircle className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-gray-700">Free Estimates</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="bg-amber-100 rounded-full p-1.5 group-hover:bg-amber-500 transition-colors duration-300">
                  <CheckCircle className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-gray-700">24/7 Emergency Service</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="bg-amber-100 rounded-full p-1.5 group-hover:bg-amber-500 transition-colors duration-300">
                  <CheckCircle className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-gray-700">Best Price Guarantee</span>
              </div>
            </div>

            <Button asChild className="bg-amber-500 text-white hover:bg-amber-600 shadow-lg hover:shadow-xl transition-all duration-300">
              <Link href="/contact">Learn More About Us</Link>
            </Button>
          </div>
        </div>

        {/* Stats Section with Card Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 group">
            <div className="text-3xl font-bold text-amber-500 mb-2 group-hover:scale-110 transition-transform inline-block">5000+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 group">
            <div className="text-3xl font-bold text-amber-500 mb-2 group-hover:scale-110 transition-transform inline-block">15+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 group">
            <div className="text-3xl font-bold text-amber-500 mb-2 group-hover:scale-110 transition-transform inline-block">24/7</div>
            <div className="text-gray-600">Emergency Service</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 group">
            <div className="text-3xl font-bold text-amber-500 mb-2 group-hover:scale-110 transition-transform inline-block">100%</div>
            <div className="text-gray-600">Satisfaction</div>
          </div>
        </div>

        {/* Values Section with Gradient Background */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">Our Core Values</h3>
            <p className="text-gray-200 max-w-2xl mx-auto">
              What makes us different is our unwavering commitment to these principles
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group bg-white/50 rounded-xl p-6 backdrop-blur-sm hover:bg-gray-500 transition-all duration-300">
              <div className="inline-flex p-4 bg-amber-100 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-100 mb-2">Quality Workmanship</h4>
              <p className="text-gray-100">
                We take pride in every job, big or small, ensuring lasting solutions
              </p>
            </div>
            
            <div className="text-center group bg-white/50 rounded-xl p-6 backdrop-blur-sm hover:bg-gray-500 transition-all duration-300">
              <div className="inline-flex p-4 bg-amber-100 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-100 mb-2">Customer First</h4>
              <p className="text-gray-200">
                Your satisfaction is our top priority from start to finish
              </p>
            </div>
            
            <div className="text-center group bg-white/50 rounded-xl p-6 backdrop-blur-sm hover:bg-gray-500 transition-all duration-300">
              <div className="inline-flex p-4 bg-amber-100 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <ThumbsUp className="w-8 h-8 text-amber-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-100 mb-2">Transparent Pricing</h4>
              <p className="text-gray-200">
                No hidden fees, just honest, upfront pricing you can trust
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Meet Our Expert Team</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Licensed, certified, and ready to solve your plumbing problems
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[1, 2, 3].map((i) => (
            <div key={i} className="text-center group">
              <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <Wrench className="w-12 h-12 text-amber-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800">Master Plumber</h4>
              <p className="text-gray-500 text-sm">15+ years experience</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                <span className="text-sm text-gray-600">5.0 (127 reviews)</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner with Gradient */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-amber-500/20 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to work with us?</h3>
              <p className="text-gray-300">Get your free estimate today and experience the difference</p>
            </div>
            <div className="flex gap-4">
              <Button asChild variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white">
                <Link href="/services">Our Services</Link>
              </Button>
              <Button asChild className="bg-amber-500 text-white hover:bg-amber-600 shadow-lg">
                <Link href="/contact" className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>Contact Us</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}