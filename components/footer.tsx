import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-[var(--dark-navy)] text-[var(--warm-white)] py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-[var(--gold)] mb-4">The Grand Meridian</h3>
            <p className="text-gray-300 mb-6">
              Experience timeless luxury in the heart of the city. Where every moment becomes a cherished memory.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[var(--gold)] hover:text-[var(--light-gold)] transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-[var(--gold)] hover:text-[var(--light-gold)] transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-[var(--gold)] hover:text-[var(--light-gold)] transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[var(--gold)] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Accommodations
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Dining
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Spa & Wellness
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Events
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-[var(--gold)] mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Concierge
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Room Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Valet Parking
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[var(--gold)] transition-colors duration-300">
                  Airport Transfer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[var(--gold)] mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-[var(--gold)] mr-3" />
                <span className="text-gray-300 text-sm">123 Luxury Avenue, City Center</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-[var(--gold)] mr-3" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 text-[var(--gold)] mr-3" />
                <span className="text-gray-300 text-sm">reservations@grandmeridian.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 The Grand Meridian. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
