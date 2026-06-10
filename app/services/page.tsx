import { 
  FaWrench, FaTint, FaFire, FaExclamationTriangle,
  FaBath, FaHome, FaBolt, FaWind,
  FaCheckCircle, FaPhone, FaShieldAlt,
  FaArrowRight, FaStar, FaTruck, FaClock, FaDollarSign
} from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function ServicesPage() {
  const mainServices = [
    {
      icon: FaWrench,
      title: 'Pipe Repair & Replacement',
      description: 'Expert repair and replacement of damaged pipes, including burst pipes and leaks.',
      features: ['Same-day service', 'Quality parts', 'Warranty included', 'Free inspection'],
      popular: true,
    },
    {
      icon: FaTint,
      title: 'Drain Cleaning',
      description: 'Professional drain cleaning services to clear clogs and keep your pipes flowing.',
      features: ['Hydro-jetting', 'Camera inspection', 'Preventive maintenance', 'Eco-friendly'],
      popular: false,
    },
    {
      icon: FaFire,
      title: 'Water Heater Services',
      description: 'Installation, repair, and maintenance of tank and tankless water heaters.',
      features: ['Tank & tankless', 'Energy efficient', 'Emergency repair', 'Annual maintenance'],
      popular: true,
    },
    {
      icon: FaExclamationTriangle,
      title: 'Emergency Plumbing',
      description: '24/7 emergency response for urgent plumbing issues like floods and gas leaks.',
      features: ['24/7 availability', '30-min response', 'No overtime fees', 'Emergency numbers'],
      popular: true,
    },
    {
      icon: FaBath,
      title: 'Bathroom Remodeling',
      description: 'Complete bathroom renovation services including fixtures, pipes, and drains.',
      features: ['Custom design', 'Premium fixtures', 'Professional installation', 'Permit handling'],
      popular: false,
    },
    {
      icon: FaHome,
      title: 'Sewer Line Services',
      description: 'Professional sewer line inspection, repair, and replacement services.',
      features: ['Camera inspection', 'Trenchless repair', 'Root removal', 'Full replacement'],
      popular: false,
    },
    {
      icon: FaBolt,
      title: 'Gas Line Services',
      description: 'Safe and professional gas line installation, repair, and maintenance.',
      features: ['Leak detection', 'New installation', 'Code compliant', 'Safety certified'],
      popular: false,
    },
    {
      icon: FaWind,
      title: 'Fixture Installation',
      description: 'Professional installation of sinks, faucets, toilets, and other fixtures.',
      features: ['Any fixture type', 'Quality parts', 'Clean installation', 'Warranty included'],
      popular: false,
    },
  ]

  const additionalServices = [
    'Leak Detection & Repair',
    'Frozen Pipe Repair',
    'Sump Pump Installation',
    'Water Softener Installation',
    'Garbage Disposal Repair',
    'Tub & Shower Installation',
    'Backflow Prevention',
    'Rooter Services',
    'Pipe Insulation',
    'Water Pressure Regulation',
    'Grease Trap Cleaning',
    'Commercial Plumbing',
  ]

  const benefits = [
    {
      icon: FaClock,
      title: '24/7 Availability',
      description: 'Emergency services available around the clock',
    },
    {
      icon: FaTruck,
      title: 'Fast Response',
      description: 'Arrive within 60 minutes for emergencies',
    },
    {
      icon: FaShieldAlt,
      title: 'Licensed & Insured',
      description: 'Fully certified professionals',
    },
    {
      icon: FaDollarSign,
      title: 'Best Price Guarantee',
      description: 'Competitive pricing with no hidden fees',
    },
  ]

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-amber-500/20 rounded-full px-4 py-1.5 border border-amber-500/40">
              <FaWrench size={14} className="text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">Our Services</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Comprehensive Plumbing Solutions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From emergency repairs to complete installations, we handle all your plumbing needs with professionalism and expertise.
          </p>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-amber-500">Professional Services</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a complete range of plumbing services for residential and commercial properties
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainServices.map((service, index) => (
              <Card 
                key={index}
                className={`group relative overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border ${
                  service.popular ? 'border-amber-300 shadow-lg' : 'border-gray-100'
                }`}
              >
                {service.popular && (
                  <div className="absolute top-0 right-0 bg-amber-500 text-white px-3 py-1 text-xs font-semibold rounded-bl-lg">
                    Popular
                  </div>
                )}
                <CardHeader>
                  <div className="mb-4 p-3 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-10 h-10 text-amber-600" />
                  </div>
                  <CardTitle className="text-xl text-gray-800 mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <FaCheckCircle size={14} className="text-amber-500 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button asChild className="w-full bg-amber-500 text-white hover:bg-amber-600">
                      <Link href="/contact" className="flex items-center justify-center gap-2">
                        <span>Contact Us</span>
                        <FaArrowRight size={16} />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Why Choose <span className="text-amber-500">QuickFlow?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We set the standard for excellence in plumbing services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex p-4 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services List */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Additional Services We Offer
              </h2>
              <p className="text-gray-600">
                No job is too big or too small for our team of experts
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {additionalServices.map((service, index) => (
                <div key={index} className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm">
                  <FaCheckCircle size={14} className="text-amber-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Schedule a Service?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us today for professional, reliable plumbing service you can trust
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-amber-500 text-white hover:bg-amber-600">
              <Link href="/contact">Contact Us Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white">
              <a href="tel:+15551234567" className="flex items-center gap-2">
                <FaPhone size={16} />
                <span>Emergency: (555) 123-4567</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}