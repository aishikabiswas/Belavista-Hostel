"use client"

import { useEffect, useRef, useState } from "react"
import { Waves, Utensils, Dumbbell, Car, Wifi, Coffee } from "lucide-react"

const amenities = [
  { icon: Waves, name: "Infinity Pool", description: "Rooftop pool with city views" },
  { icon: Utensils, name: "Fine Dining", description: "Michelin-starred restaurant" },
  { icon: Dumbbell, name: "Fitness Center", description: "24/7 state-of-the-art gym" },
  { icon: Car, name: "Valet Parking", description: "Complimentary valet service" },
  { icon: Wifi, name: "High-Speed WiFi", description: "Complimentary throughout" },
  { icon: Coffee, name: "Spa & Wellness", description: "Full-service luxury spa" },
]

export default function AmenitiesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          amenities.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index])
            }, index * 200)
          })
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-[var(--warm-white)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="h-px w-16 bg-[var(--gold)] mx-auto mb-8"></div>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--navy)] mb-6">World-Class Amenities</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">Every amenity designed to exceed your expectations</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon
            const isVisible = visibleItems.includes(index)

            return (
              <div
                key={index}
                className={`text-center p-8 rounded-lg bg-white shadow-lg transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--gold)] rounded-full mb-6 animate-float">
                  <Icon className="w-8 h-8 text-[var(--navy)]" />
                </div>
                <h3 className="font-serif text-xl text-[var(--navy)] mb-3">{amenity.name}</h3>
                <p className="text-gray-600">{amenity.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
