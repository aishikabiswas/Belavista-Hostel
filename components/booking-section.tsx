"use client"

import { useState } from "react"
import { Calendar, Users, Bed } from "lucide-react"

export default function BookingSection() {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [roomType, setRoomType] = useState("deluxe")

  return (
    <section className="py-24 bg-[var(--navy)]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="h-px w-16 bg-[var(--gold)] mx-auto mb-8"></div>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--warm-white)] mb-6">Reserve Your Stay</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience luxury like never before. Book your unforgettable stay today.
          </p>
        </div>

        <div className="bg-white rounded-lg p-8 shadow-2xl">
          <form className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Check-in */}
            <div>
              <label className="block text-sm font-semibold text-[var(--navy)] mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[var(--gold)] focus:border-transparent"
              />
            </div>

            {/* Check-out */}
            <div>
              <label className="block text-sm font-semibold text-[var(--navy)] mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[var(--gold)] focus:border-transparent"
              />
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm font-semibold text-[var(--navy)] mb-2">
                <Users className="w-4 h-4 inline mr-2" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[var(--gold)] focus:border-transparent"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>

            {/* Room Type */}
            <div>
              <label className="block text-sm font-semibold text-[var(--navy)] mb-2">
                <Bed className="w-4 h-4 inline mr-2" />
                Room Type
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[var(--gold)] focus:border-transparent"
              >
                <option value="deluxe">Deluxe Suite</option>
                <option value="executive">Executive Suite</option>
                <option value="presidential">Presidential Suite</option>
              </select>
            </div>
          </form>

          <div className="mt-8 text-center">
            <button className="bg-[var(--gold)] text-[var(--navy)] px-12 py-4 rounded-md font-bold text-lg hover:bg-[var(--light-gold)] transition-colors duration-300 animate-pulse-gold">
              Book Your Stay
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
