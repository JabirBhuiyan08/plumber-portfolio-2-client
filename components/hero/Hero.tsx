import Link from 'next/link'
import Image from 'next/image'
import { Phone, Wrench, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import plumber from '../../public/plumber1.jpg'

export default function Hero() {
  return (
    <section className="relative text-white">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={plumber}
          alt="Plumbing background"
          fill
          className="object-cover object-center" // or object-top, object-bottom
          priority
          sizes="100vw"
          quality={90}
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90"></div>
      </div>

      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full filter blur-28 opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-6 justify-center md:justify-start">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="text-sm text-amber-400 ml-2">Trusted by 1000+ customers</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Local
              <span className="text-amber-400 block">Plumbing Expert</span>
            </h1>

            <p className="text-lg mb-8 text-gray-200">
              Fast, reliable, and affordable plumbing solutions available 24/7 for emergencies.
              Licensed, insured, and ready to help!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold">
                <Link href="/contact" className="flex items-center space-x-2">
                  <Wrench size={20} />
                  <span>Get Free Quote</span>
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-gray-900 transition-all duration-300">
                <a href="tel:+1234567890" className="flex items-center space-x-2">
                  <Phone size={20} />
                  <span>Call Now</span>
                </a>
              </Button>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-amber-500/20 to-transparent rounded-2xl p-8 backdrop-blur-sm border border-amber-500/20">
              <div className="text-center">
                <div className="text-6xl mb-4">🔧</div>
                <p className="text-2xl font-bold text-amber-400">Emergency?</p>
                <p className="text-gray-300 mt-2">We re here 24/7</p>
                <div className="mt-6 text-3xl font-bold text-white">(555) 123-4567</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}