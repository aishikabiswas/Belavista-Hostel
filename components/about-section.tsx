// "use client"

// import { useEffect, useRef, useState } from "react"

// export default function AboutSection() {
//   const [isVisible, setIsVisible] = useState(false)
//   const sectionRef = useRef<HTMLElement>(null)

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true)
//         }
//       },
//       { threshold: 0.3 },
//     )

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current)
//     }

//     return () => observer.disconnect()
//   }, [])

//   return (
//     <section ref={sectionRef} className="py-24 bg-[var(--warm-white)]">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="grid md:grid-cols-2 gap-16 items-center">
//           {/* Image */}
//           <div
//             className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
//           >
//             <img
//               src="https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//               alt="Luxury hotel lobby"
//               className="w-full h-[600px] object-cover rounded-lg shadow-2xl"
//             />
//           </div>

//           {/* Content */}
//           <div
//             className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
//           >
//             <div className="h-px w-16 bg-[var(--gold)] mb-8"></div>
//             <h2 className="font-serif text-4xl md:text-5xl text-[var(--navy)] mb-6">A Legacy of Excellence</h2>
//             <p className="text-lg text-gray-700 mb-6 leading-relaxed">
//               Since 1925, The Grand Meridian has been the epitome of luxury hospitality. Our heritage spans nearly a
//               century of welcoming distinguished guests from around the world.
//             </p>
//             <p className="text-lg text-gray-700 mb-8 leading-relaxed">
//               Every detail has been carefully curated to create an atmosphere of refined elegance, where timeless
//               sophistication meets modern comfort.
//             </p>
//             <div className="grid grid-cols-2 gap-8">
//               <div>
//                 <h3 className="font-serif text-2xl text-[var(--navy)] mb-2">98 Years</h3>
//                 <p className="text-gray-600">of Heritage</p>
//               </div>
//               <div>
//                 <h3 className="font-serif text-2xl text-[var(--navy)] mb-2">5 Star</h3>
//                 <p className="text-gray-600">Luxury Rating</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { useEffect, useRef, useState } from "react"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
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
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image with Hover Animation */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <div className="overflow-hidden rounded-lg shadow-2xl group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1709805619372-40de3f158e83?q=80&w=1195&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Luxury hotel lobby"
                className="w-full h-[600px] object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            <div className="h-px w-16 bg-[var(--gold)] mb-8"></div>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--navy)] mb-6">A Legacy of Excellence</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Since 1925, The Grand Meridian has been the epitome of luxury hospitality. Our heritage spans nearly a
              century of welcoming distinguished guests from around the world.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Every detail has been carefully curated to create an atmosphere of refined elegance, where timeless
              sophistication meets modern comfort.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="group">
                <h3 className="font-serif text-2xl text-[var(--navy)] mb-2 flex items-center gap-2 transition-all duration-300 group-hover:scale-105">
                  <span className="text-3xl">🏛️</span>
                  98 Years
                </h3>
                <p className="text-gray-600">of Heritage</p>
              </div>
              <div className="group">
                <h3 className="font-serif text-2xl text-[var(--navy)] mb-2 flex items-center gap-2 transition-all duration-300 group-hover:scale-105">
                  <span className="text-3xl">⭐</span>
                  5 Star
                </h3>
                <p className="text-gray-600">Luxury Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
