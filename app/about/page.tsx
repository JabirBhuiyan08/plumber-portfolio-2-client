import { 
  FaBuilding, FaUsers, FaTrophy, FaChartLine,
  FaShieldAlt, FaHandshake, FaLeaf, FaRegClock,
  FaCertificate, FaMedal, FaAward, FaRegHeart,
  FaRegSmile, FaRegStar, FaGlobe, FaRegThumbsUp
} from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export default function BusinessPage() {
  const coreValues = [
    {
      icon: FaShieldAlt,
      title: 'Integrity',
      description: 'We operate with complete transparency and honesty in every interaction.',
    },
    {
      icon: FaHandshake,
      title: 'Trust',
      description: 'Building lasting relationships through reliable and dependable service.',
    },
    {
      icon: FaRegHeart,
      title: 'Compassion',
      description: 'Understanding your stress and treating your home with care and respect.',
    },
    {
      icon: FaLeaf,
      title: 'Sustainability',
      description: 'Eco-friendly solutions that save water and reduce environmental impact.',
    },
  ]

  const milestones = [
    {
      year: '2010',
      title: 'Company Founded',
      description: 'QuickFlow Plumbing started with just one truck and a dream.',
      icon: FaBuilding,
    },
    {
      year: '2013',
      title: 'Team Expansion',
      description: 'Grew to 10 licensed plumbers serving the local community.',
      icon: FaUsers,
    },
    {
      year: '2016',
      title: 'Industry Award',
      description: 'Received "Best Plumbing Service" award from local business association.',
      icon: FaTrophy,
    },
    {
      year: '2019',
      title: '24/7 Service Launch',
      description: 'Became the first in the area to offer round-the-clock emergency service.',
      icon: FaRegClock,
    },
    {
      year: '2022',
      title: '10000th Customer',
      description: 'Celebrated serving over 10,000 satisfied customers.',
      icon: FaChartLine,
    },
    {
      year: '2024',
      title: 'Green Initiative',
      description: 'Launched eco-friendly plumbing solutions program.',
      icon: FaLeaf,
    },
  ]

  const certifications = [
    {
      name: 'Licensed Master Plumber',
      issuer: 'State Contractors Board',
      icon: FaCertificate,
    },
    {
      name: 'Green Plumber Certification',
      issuer: 'Green Plumbers USA',
      icon: FaLeaf,
    },
    {
      name: 'Backflow Prevention Certified',
      issuer: 'American Backflow Prevention Association',
      icon: FaShieldAlt,
    },
    {
      name: 'OSHA Safety Certified',
      issuer: 'Occupational Safety & Health Administration',
      icon: FaMedal,
    },
    {
      name: 'Better Business Bureau A+',
      issuer: 'BBB Accredited Business',
      icon: FaAward,
    },
    {
      name: 'EPA Certified Partner',
      issuer: 'Environmental Protection Agency',
      icon: FaGlobe,
    },
  ]

  const stats = [
    {
      number: '15+',
      label: 'Years Experience',
      icon: FaRegClock,
    },
    {
      number: '10,000+',
      label: 'Happy Customers',
      icon: FaRegSmile,
    },
    {
      number: '98%',
      label: 'Satisfaction Rate',
      icon: FaRegStar,
    },
    {
      number: '100%',
      label: 'Commitment to Quality',
      icon: FaRegThumbsUp,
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
              <FaBuilding size={14} className="text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">Our Business</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Building a Better <span className="text-amber-500">Plumbing Future</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover what makes QuickFlow Plumbing a trusted name in the industry
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Our <span className="text-amber-500">Mission</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              To provide exceptional plumbing services that exceed customer expectations, 
              while maintaining the highest standards of integrity, professionalism, 
              and environmental responsibility.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex p-4 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core <span className="text-amber-500">Values</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-3 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-amber-500">Journey</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key milestones in our company's history
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl">
                      <milestone.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-amber-500">{milestone.year}</div>
                      <h3 className="font-semibold text-gray-800">{milestone.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-600">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Certifications & <span className="text-amber-500">Accreditations</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence is backed by industry recognition
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow border border-gray-100">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-3 bg-amber-50 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <cert.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{cert.name}</h3>
                    <p className="text-sm text-gray-500">{cert.issuer}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Involvement */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Giving Back to Our <span className="text-amber-500">Community</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We believe in supporting the communities that support us
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-white border-none shadow-md">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">🏠</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Free Plumbing for Seniors</h3>
                <p className="text-gray-600 text-sm">Annual program providing free plumbing repairs for elderly residents</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-md">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">🎓</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Plumbing Apprenticeship</h3>
                <p className="text-gray-600 text-sm">Training the next generation of plumbers through hands-on programs</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-md">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">💧</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Water Conservation</h3>
                <p className="text-gray-600 text-sm">Partnering with local organizations to promote water conservation</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our <span className="text-amber-500">Team Culture</span>
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At QuickFlow Plumbing, we believe that happy employees lead to happy customers. 
                We invest in our team through continuous training, competitive benefits, 
                and a supportive work environment.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700">Ongoing professional development</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700">Safety-first approach to every job</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700">Family-friendly workplace policies</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700">Regular team building and training sessions</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 text-center">
              <FaUsers className="w-20 h-20 text-amber-400 mx-auto mb-4" />
              <p className="text-gray-600 italic">
                "Our team is our greatest asset. We treat every employee like family 
                and every customer like a neighbor."
              </p>
              <p className="text-gray-800 font-semibold mt-4">— Mike Johnson, Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Work With a Company You Can Trust?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the QuickFlow difference for yourself
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-amber-500 text-white hover:bg-amber-600">
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white">
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}