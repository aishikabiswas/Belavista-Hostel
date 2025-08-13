// "use client"

// import { useEffect, useState } from "react"
// import { Star, ChevronLeft, ChevronRight } from "lucide-react"

// const testimonials = [
//   {
//     name: "Michael Chen",
//     location: "New York, NY",
//     rating: 5,
//     text: "Absolutely exceptional service and accommodations. The attention to detail is unmatched.",
//     avatar: "https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//   },
//   {
//     name: "Sarah Johnson",
//     location: "San Francisco, CA",
//     rating: 5,
//     text: "A truly luxurious experience from check-in to check-out. Will definitely return.",
//     avatar: "https://images.unsplash.com/photo-1598550880863-4e8aa3d0edb4?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//   },
//   {
//     name: "Emma Williams",
//     location: "London, UK",
//     rating: 5,
//     text: "The Grand Meridian exceeded all expectations. Pure luxury and elegance.",
//     avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//   },
// ]

// export default function Testimonials() {
//   const [currentTestimonial, setCurrentTestimonial] = useState(0)

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
//     }, 5000)

//     return () => clearInterval(interval)
//   }, [])

//   const nextTestimonial = () => {
//     setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
//   }

//   const prevTestimonial = () => {
//     setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
//   }

//   return (
//     <section className="py-24 bg-[var(--warm-white)]">
//       <div className="max-w-4xl mx-auto px-4">
//         <div className="text-center mb-16">
//           <div className="h-px w-16 bg-[var(--gold)] mx-auto mb-8"></div>
//           <h2 className="font-serif text-4xl md:text-5xl text-[var(--navy)] mb-6">Guest Testimonials</h2>
//         </div>

//         <div className="relative">
//           <div className="overflow-hidden">
//             <div
//               className="flex transition-transform duration-500 ease-in-out"
//               style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
//             >
//               {testimonials.map((testimonial, index) => (
//                 <div key={index} className="w-full flex-shrink-0">
//                   <div className="text-center">
//                     <img
//                       src={testimonial.avatar || "/placeholder.svg"}
//                       alt={testimonial.name}
//                       className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
//                     />
//                     <div className="flex justify-center mb-4">
//                       {[...Array(testimonial.rating)].map((_, i) => (
//                         <Star key={i} className="w-5 h-5 text-[var(--gold)] fill-current" />
//                       ))}
//                     </div>
//                     <blockquote className="text-xl text-gray-700 mb-6 italic max-w-2xl mx-auto">
//                       "{testimonial.text}"
//                     </blockquote>
//                     <div>
//                       <p className="font-semibold text-[var(--navy)]">{testimonial.name}</p>
//                       <p className="text-gray-600">{testimonial.location}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Navigation */}
//           <button
//             onClick={prevTestimonial}
//             className="absolute left-0 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-2 rounded-full hover:bg-[var(--light-gold)] transition-colors duration-300"
//           >
//             <ChevronLeft className="w-6 h-6" />
//           </button>
//           <button
//             onClick={nextTestimonial}
//             className="absolute right-0 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-2 rounded-full hover:bg-[var(--light-gold)] transition-colors duration-300"
//           >
//             <ChevronRight className="w-6 h-6" />
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { useEffect, useState } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "Alex Rodriguez",
    location: "Barcelona, Spain", 
    rating: 5,
    text: "Amazing hostel experience! Clean facilities, friendly staff, and great location. Met so many fellow travelers here.",
    avatar: "https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Maya Patel",
    location: "Mumbai, India",
    rating: 5,
    text: "Perfect for backpackers! Affordable, comfortable beds, and the common area is perfect for socializing. Highly recommend!",
    avatar: "https://images.unsplash.com/photo-1598550880863-4e8aa3d0edb4?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Jake Thompson",
    location: "Sydney, Australia",
    rating: 5,
    text: "Best hostel I've stayed at! Great vibes, clean shared kitchen, and the location is unbeatable. Will definitely book again!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
]

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-[var(--warm-white)]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="h-px w-16 bg-[var(--gold)] mx-auto mb-8"></div>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--navy)] mb-6">Guest Reviews</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See what fellow travelers are saying about their stay at Belavista Hostels
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-yellow-400/20">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mx-auto mb-6 object-cover border-4 border-yellow-400/30"
                    />
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-[var(--gold)] fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-xl text-gray-700 mb-6 italic max-w-2xl mx-auto leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>
                    <div>
                      <p className="font-semibold text-[var(--navy)] text-lg">{testimonial.name}</p>
                      <p className="text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-3 rounded-full hover:bg-yellow-500 transition-all duration-300 shadow-lg hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-3 rounded-full hover:bg-yellow-500 transition-all duration-300 shadow-lg hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? "bg-[var(--gold)] scale-125" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
