'use client'

import { useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight, User, Calendar, ThumbsUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const testimonials = [
  {
    id: 1,
    name: 'John Anderson',
    location: 'Los Angeles, CA',
    rating: 5,
    date: 'March 15, 2024',
    service: 'Emergency Pipe Repair',
    comment: 'QuickFlow Plumbing saved the day! My basement was flooding at 2 AM, and they arrived within 30 minutes. The plumber was professional, fixed the issue quickly, and the price was very reasonable. Highly recommend!',
    avatar: 'JA',
  },
  {
    id: 2,
    name: 'Sarah Martinez',
    location: 'San Diego, CA',
    rating: 5,
    date: 'March 10, 2024',
    service: 'Water Heater Installation',
    comment: 'Excellent service from start to finish. The team installed our new tankless water heater efficiently and cleaned up everything afterward. They explained all our options and helped us choose the best one for our needs.',
    avatar: 'SM',
  },
  {
    id: 3,
    name: 'Michael Thompson',
    location: 'Irvine, CA',
    rating: 5,
    date: 'March 5, 2024',
    service: 'Drain Cleaning',
    comment: 'Had a stubborn clog that other plumbers couldn\'t fix. QuickFlow came with specialized equipment and solved the problem in no time. Their pricing was transparent and fair. Will definitely use them again.',
    avatar: 'MT',
  },
  {
    id: 4,
    name: 'Jennifer Lee',
    location: 'Santa Monica, CA',
    rating: 4,
    date: 'February 28, 2024',
    service: 'Bathroom Renovation',
    comment: 'Great experience with QuickFlow! They remodeled our bathroom and did an amazing job. The team was punctual, professional, and paid attention to every detail. Highly professional service.',
    avatar: 'JL',
  },
  {
    id: 5,
    name: 'Robert Wilson',
    location: 'Long Beach, CA',
    rating: 5,
    date: 'February 20, 2024',
    service: 'Gas Line Repair',
    comment: 'Very professional and knowledgeable team. They identified the gas leak quickly and fixed it safely. Their attention to safety and quality workmanship is impressive. Five stars!',
    avatar: 'RW',
  },
  {
    id: 6,
    name: 'Lisa Garcia',
    location: 'Anaheim, CA',
    rating: 5,
    date: 'February 15, 2024',
    service: 'Leak Detection',
    comment: 'Couldn\'t be happier with their service! They found a hidden leak that was causing high water bills. Fixed it without damaging our walls. Saved us money in the long run.',
    avatar: 'LG',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3
  const totalPages = Math.ceil(testimonials.length / itemsPerPage)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  )

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 bg-amber-50 rounded-full px-4 py-1.5 border border-amber-200">
              <Star size={14} className="text-amber-500" />
              <span className="text-amber-600 text-sm font-medium">Testimonials</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gray-800">What Our </span>
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              Customers Say
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Don't just take our word for it - hear from our satisfied customers
          </p>
          
          {/* Rating Summary */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-gray-800">4.9</span>
              <span className="text-gray-500 text-sm">(500+ reviews)</span>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial) => (
              <Card 
                key={testimonial.id}
                className="group bg-white border border-gray-100 hover:border-amber-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-amber-400 opacity-50" />
                  </div>
                  
                  {/* Rating */}
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={`${i < testimonial.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  
                  {/* Comment */}
                  <p className="text-gray-600 mb-6 leading-relaxed line-clamp-4">
                    "{testimonial.comment}"
                  </p>
                  
                  {/* Customer Info */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <User size={12} />
                          <span>{testimonial.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-amber-600 font-medium">{testimonial.service}</div>
                      <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                        <Calendar size={10} />
                        <span>{testimonial.date}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation Buttons */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-4 mt-10">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                className="border-amber-200 hover:bg-amber-50 hover:border-amber-300"
              >
                <ChevronLeft size={20} className="text-amber-600" />
              </Button>
              <div className="flex gap-2 items-center">
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex 
                        ? 'w-8 bg-amber-500' 
                        : 'w-2 bg-amber-200 hover:bg-amber-300'
                    }`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                className="border-amber-200 hover:bg-amber-50 hover:border-amber-300"
              >
                <ChevronRight size={20} className="text-amber-600" />
              </Button>
            </div>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-amber-500">500+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-amber-500">98%</div>
            <div className="text-sm text-gray-600">Satisfaction Rate</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-amber-500">4.9/5</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-2xl font-bold text-amber-500">100+</div>
            <div className="text-sm text-gray-600">5-Star Reviews</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-amber-100">
          <h3 className="text-2xl font-bold text-white mb-2">Ready to Experience Quality Service?</h3>
          <p className="text-gray-300 mb-6">Join our family of satisfied customers today</p>
          <Button asChild className="bg-amber-500 text-white hover:bg-amber-600 shadow-lg">
            <a href="/contact" className="flex items-center gap-2">
              <ThumbsUp size={18} />
              <span>Schedule Your Service Now</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}