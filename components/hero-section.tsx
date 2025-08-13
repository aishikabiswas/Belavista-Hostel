// "use client"

// import { useEffect, useState } from "react"
// import { ChevronDown } from "lucide-react"

// export default function HeroSection() {
//   const [isLoaded, setIsLoaded] = useState(false)

//   useEffect(() => {
//     setIsLoaded(true)
//   }, [])

//   return (
//     <section className="relative h-screen overflow-hidden bg-[var(--navy)]">
//       {/* Video Background */}
//       <div className="absolute inset-0">
//         <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-70">
//           <source src="/luxury-hotel-cinematic.png" type="video/mp4" />
//         </video>
//         <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
//       </div>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
//         {/* Logo Animation */}
//         <div
//           className={`mb-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
//         >
//           <h1 className="font-serif text-6xl md:text-8xl font-bold text-[var(--warm-white)] mb-4">
//             The Grand
//             <span className="block text-[var(--gold)]">Meridian</span>
//           </h1>
//         </div>

//         {/* Tagline with letter-by-letter reveal */}
//         <div
//           className={`transition-all duration-1500 delay-500 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
//         >
//           <p className="text-xl md:text-2xl text-[var(--warm-white)] font-light tracking-wide mb-12">
//             Experience Timeless Luxury
//           </p>
//         </div>

//         {/* Scroll Indicator */}
//         <div
//           className={`absolute bottom-8 transition-all duration-2000 delay-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
//         >
//           <div className="scroll-indicator">
//             <ChevronDown className="w-8 h-8 text-[var(--gold)]" />
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { useEffect, useState, useRef } from "react"
import { ChevronDown, Search, MapPin } from "lucide-react"

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)

  const hostels = [
    "Sadaf 5",
    "Sadaf 6", 
    "Sadaf 2",
    "Nas Villa",
    "Remal 1"
  ]

  const filteredHostels = hostels.filter(hostel =>
    hostel.toLowerCase().includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    setIsLoaded(true)
    
    const video = videoRef.current
    if (video) {
      video.play().catch((error) => {
        console.log("Video autoplay failed:", error)
      })
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchClick = () => {
    setShowDropdown(true)
  }

  const handleHostelSelect = (hostel: string) => {
    setSearchQuery(hostel)
    setShowDropdown(false)
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery)
    }
  }

  return (
    <section className="relative h-screen overflow-visible bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        {/* Logo Animation */}
        <div
          className={`mb-12 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-2xl">
            Belavista
            <span className="block text-yellow-400 mt-2">Hostels</span>
          </h1>
        </div>

        {/* Tagline */}
        <div
          className={`transition-all duration-1500 delay-500 mb-16 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-light tracking-wide drop-shadow-lg">
            Experience Timeless Luxury
          </p>
        </div>

        {/* Enhanced Search Bar - Fixed Container */}
        <div
          className={`w-full max-w-3xl mx-auto transition-all duration-2000 delay-700 relative ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ zIndex: 9999 }}
        >
          <div ref={searchRef} className="relative">
            {/* Search Input Container */}
            <div className="relative bg-white/15 backdrop-blur-2xl rounded-2xl border-2 border-yellow-400 shadow-2xl p-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClick={handleSearchClick}
                  placeholder="Search for hostels..."
                  className="w-full px-6 py-4 pl-14 pr-32 bg-transparent text-white placeholder-white/70 focus:outline-none text-lg font-medium"
                />
                <MapPin className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-yellow-400" />
                <button 
                  onClick={handleSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Search
                </button>
              </div>
            </div>

            {/* Fixed Dropdown with Maximum Visibility */}
            {showDropdown && (
              <div 
                className="absolute top-full left-0 right-0 mt-4"
                style={{ zIndex: 99999 }}
              >
                <div className="bg-white rounded-2xl border-2 border-yellow-400 shadow-2xl overflow-hidden max-h-80">
                  {filteredHostels.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {filteredHostels.map((hostel, index) => (
                        <div
                          key={index}
                          onClick={() => handleHostelSelect(hostel)}
                          className="group px-6 py-4 hover:bg-yellow-50 cursor-pointer transition-all duration-200 flex items-center gap-3 first:rounded-t-xl last:rounded-b-xl"
                        >
                          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center group-hover:bg-yellow-200 transition-colors">
                            <MapPin className="w-4 h-4 text-yellow-600" />
                          </div>
                          <div>
                            <span className="text-gray-800 font-semibold group-hover:text-gray-900 text-lg block">
                              {hostel}
                            </span>
                            <span className="text-gray-500 text-sm">Luxury Hostel</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-6 py-8 text-gray-500 text-center">
                      <Search className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="font-medium">No hostels found</p>
                      <p className="text-sm">Try searching for "{searchQuery}"</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-12 transition-all duration-2000 delay-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/70 text-sm font-medium">Scroll to explore</span>
            <ChevronDown className="w-8 h-8 text-yellow-400 animate-bounce drop-shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
