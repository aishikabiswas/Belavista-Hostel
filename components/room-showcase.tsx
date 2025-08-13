// "use client"

// import { useState } from "react"
// import { ChevronLeft, ChevronRight } from "lucide-react"

// const rooms = [
//   {
//     id: 1,
//     name: "Deluxe Suite",
//     price: "$450",
//     image: "/luxury-hotel-suite.png",
//     description: "Elegant comfort with premium amenities and stunning city views.",
//   },
//   {
//     id: 2,
//     name: "Presidential Suite",
//     price: "$1,200",
//     image: "/luxury-presidential-suite.png",
//     description: "The pinnacle of luxury with separate living areas and panoramic views.",
//   },
//   {
//     id: 3,
//     name: "Executive Suite",
//     price: "$750",
//     image: "/luxury-hotel-suite.png",
//     description: "Perfect for business travelers with dedicated work spaces.",
//   },
// ]

// export default function RoomShowcase() {
//   const [currentRoom, setCurrentRoom] = useState(0)

//   const nextRoom = () => {
//     setCurrentRoom((prev) => (prev + 1) % rooms.length)
//   }

//   const prevRoom = () => {
//     setCurrentRoom((prev) => (prev - 1 + rooms.length) % rooms.length)
//   }

//   return (
//     <section className="py-24 bg-[var(--navy)]">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="text-center mb-16">
//           <div className="h-px w-16 bg-[var(--gold)] mx-auto mb-8"></div>
//           <h2 className="font-serif text-4xl md:text-5xl text-[var(--warm-white)] mb-6">Luxury Accommodations</h2>
//           <p className="text-xl text-gray-300 max-w-2xl mx-auto">
//             Each room is a sanctuary of comfort, designed with meticulous attention to detail
//           </p>
//         </div>

//         {/* Room Carousel */}
//         <div className="relative">
//           <div className="overflow-hidden rounded-lg">
//             <div
//               className="flex transition-transform duration-500 ease-in-out"
//               style={{ transform: `translateX(-${currentRoom * 100}%)` }}
//             >
//               {rooms.map((room) => (
//                 <div key={room.id} className="w-full flex-shrink-0">
//                   <div className="grid md:grid-cols-2 gap-8 items-center">
//                     <div className="relative group">
//                       <img
//                         src={room.image || "/placeholder.svg"}
//                         alt={room.name}
//                         className="w-full h-[500px] object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
//                       <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                         <span className="text-[var(--gold)] font-serif text-2xl">{room.price}</span>
//                         <span className="text-white text-sm block">per night</span>
//                       </div>
//                     </div>
//                     <div className="text-[var(--warm-white)]">
//                       <h3 className="font-serif text-3xl mb-4">{room.name}</h3>
//                       <p className="text-lg text-gray-300 mb-6 leading-relaxed">{room.description}</p>
//                       <button className="bg-[var(--gold)] text-[var(--navy)] px-8 py-3 rounded-md font-semibold hover:bg-[var(--light-gold)] transition-colors duration-300 animate-pulse-gold">
//                         Book Now
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Navigation */}
//           <button
//             onClick={prevRoom}
//             className="absolute left-4 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-2 rounded-full hover:bg-[var(--light-gold)] transition-colors duration-300"
//           >
//             <ChevronLeft className="w-6 h-6" />
//           </button>
//           <button
//             onClick={nextRoom}
//             className="absolute right-4 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-2 rounded-full hover:bg-[var(--light-gold)] transition-colors duration-300"
//           >
//             <ChevronRight className="w-6 h-6" />
//           </button>

//           {/* Dots */}
//           <div className="flex justify-center mt-8 space-x-2">
//             {rooms.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentRoom(index)}
//                 className={`w-3 h-3 rounded-full transition-colors duration-300 ${
//                   index === currentRoom ? "bg-[var(--gold)]" : "bg-gray-500"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Users, Bed, Wifi, Car, Coffee, Bath } from "lucide-react"

const rooms = [
  {
    id: 1,
    name: "Deluxe Suite",
    price: "$450",
    image: "/luxury-hotel-suite.png",
    description: "Immerse yourself in elegant comfort with our Deluxe Suite, featuring premium amenities and stunning city views that stretch across the horizon.",
    fullDescription: "This spacious 45 sqm suite combines contemporary design with classic luxury. Floor-to-ceiling windows flood the space with natural light, while marble bathrooms and Egyptian cotton linens ensure your utmost comfort. Perfect for couples seeking a romantic getaway or business travelers who appreciate refined accommodations.",
    amenities: ["King Size Bed", "City View", "Marble Bathroom", "Mini Bar", "Free WiFi", "24/7 Room Service"],
    capacity: "2 Guests",
    size: "45 sqm",
    features: ["🛏️ Luxurious King Bed", "🌃 Panoramic City Views", "🛁 Marble En-suite", "☕ Premium Coffee Station"]
  },
  {
    id: 2,
    name: "Presidential Suite",
    price: "$1,200",
    image: "/luxury-presidential-suite.png",
    description: "Experience the pinnacle of luxury in our Presidential Suite, featuring separate living areas, dining space, and breathtaking panoramic views.",
    fullDescription: "Our crown jewel spans 120 sqm of pure luxury, featuring a separate living room, dining area, and master bedroom. The suite includes a private terrace, premium entertainment system, and personalized concierge service. Every detail reflects our commitment to providing an unparalleled luxury experience for our most distinguished guests.",
    amenities: ["Master Bedroom", "Separate Living Room", "Private Terrace", "Butler Service", "Premium Bar", "Spa Bathroom"],
    capacity: "4 Guests",
    size: "120 sqm",
    features: ["👑 Presidential Treatment", "🏙️ Private Terrace Views", "🍾 Premium Bar Service", "🛁 Spa-Style Bathroom"]
  },
  {
    id: 3,
    name: "Executive Suite",
    price: "$750",
    image: "/luxury-hotel-suite.png",
    description: "Designed for the modern business traveler, featuring dedicated work spaces, high-speed connectivity, and executive-level amenities.",
    fullDescription: "The perfect fusion of productivity and comfort, our 60 sqm Executive Suite features a dedicated work area with ergonomic furniture, multiple charging stations, and complimentary high-speed internet. The separate seating area provides space for informal meetings, while premium amenities ensure relaxation after a productive day.",
    amenities: ["Work Desk", "Meeting Area", "High-Speed Internet", "Printer Access", "Express Laundry", "Executive Lounge Access"],
    capacity: "2-3 Guests",
    size: "60 sqm",
    features: ["💼 Dedicated Office Space", "📶 Ultra-Fast WiFi", "🤝 Meeting Area", "🏢 Executive Lounge Access"]
  },
]

export default function RoomShowcase() {
  const [currentRoom, setCurrentRoom] = useState(0)

  const nextRoom = () => {
    setCurrentRoom((prev) => (prev + 1) % rooms.length)
  }

  const prevRoom = () => {
    setCurrentRoom((prev) => (prev - 1 + rooms.length) % rooms.length)
  }

  return (
    <section className="py-24 bg-[var(--navy)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="h-px w-16 bg-[var(--gold)] mx-auto mb-8"></div>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--warm-white)] mb-6">Luxury Accommodations</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Each room is a sanctuary of comfort, designed with meticulous attention to detail and world-class amenities
          </p>
        </div>

        {/* Room Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentRoom * 100}%)` }}
            >
              {rooms.map((room) => (
                <div key={room.id} className="w-full flex-shrink-0">
                  <div className="grid md:grid-cols-5 gap-8 items-center bg-white/5 backdrop-blur-sm rounded-2xl p-8">
                    {/* Image Section */}
                    <div className="md:col-span-3 relative group">
                      <img
                        src={room.image || "/placeholder.svg"}
                        alt={room.name}
                        className="w-full h-[400px] md:h-[500px] object-cover rounded-xl transition-all duration-500 group-hover:scale-105 shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl" />
                      <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <span className="text-[var(--gold)] font-serif text-3xl font-bold">{room.price}</span>
                        <span className="text-white text-sm block">per night</span>
                      </div>
                      
                      {/* Room Size Badge */}
                      <div className="absolute top-6 right-6 bg-[var(--gold)]/90 text-[var(--navy)] px-4 py-2 rounded-full font-semibold text-sm">
                        {room.size}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="md:col-span-2 text-[var(--warm-white)] space-y-6">
                      <div>
                        <h3 className="font-serif text-3xl md:text-4xl mb-2 text-[var(--gold)]">{room.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {room.capacity}
                          </span>
                          <span className="flex items-center gap-1">
                            <Bed className="w-4 h-4" />
                            {room.size}
                          </span>
                        </div>
                      </div>

                      <p className="text-lg text-gray-300 leading-relaxed">{room.description}</p>
                      
                      <div className="bg-white/10 rounded-lg p-4">
                        <p className="text-sm text-gray-300 leading-relaxed mb-3">{room.fullDescription}</p>
                      </div>

                      {/* Key Features */}
                      <div>
                        <h4 className="font-semibold mb-3 text-[var(--gold)]">Key Features</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {room.features.map((feature, index) => (
                            <div key={index} className="text-sm text-gray-300 flex items-center">
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Amenities Grid */}
                      <div>
                        <h4 className="font-semibold mb-3 text-[var(--gold)]">Amenities</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                          {room.amenities.map((amenity, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-[var(--gold)] rounded-full"></div>
                              {amenity}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4">
                        <button className="bg-gradient-to-r from-[var(--gold)] to-yellow-500 text-[var(--navy)] px-8 py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-[var(--gold)] transition-all duration-300 transform hover:scale-105 shadow-lg w-full md:w-auto">
                          Book This Suite
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Navigation */}
          <button
            onClick={prevRoom}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-3 rounded-full hover:bg-yellow-500 transition-all duration-300 transform hover:scale-110 shadow-xl z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextRoom}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-[var(--gold)] text-[var(--navy)] p-3 rounded-full hover:bg-yellow-500 transition-all duration-300 transform hover:scale-110 shadow-xl z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Enhanced Dots with Room Names */}
          <div className="flex justify-center mt-8 space-x-4">
            {rooms.map((room, index) => (
              <button
                key={index}
                onClick={() => setCurrentRoom(index)}
                className={`flex flex-col items-center transition-all duration-300 p-2 rounded-lg ${
                  index === currentRoom ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                <div className={`w-3 h-3 rounded-full transition-all duration-300 mb-1 ${
                  index === currentRoom ? "bg-[var(--gold)] scale-125" : "bg-gray-500"
                }`} />
                <span className={`text-xs transition-all duration-300 ${
                  index === currentRoom ? "text-[var(--gold)]" : "text-gray-400"
                }`}>
                  {room.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
