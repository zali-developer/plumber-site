import Link from 'next/link'
import { Phone, MapPin, Clock, Droplets, Facebook, Star } from 'lucide-react'

const services = [
  'Emergency Plumbing',
  'Boiler Repairs & Servicing',
  'Bathroom Fitting',
  'Central Heating',
  'Leak Detection',
  'Radiators',
]

const areas = ['Worsley', 'Salford', 'Eccles', 'Walkden', 'Monton', 'Boothstown', 'Little Hulton', 'Greater Manchester']

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* CTA strip */}
      <div className="bg-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-white text-2xl md:text-3xl font-extrabold leading-tight">
                Got a plumbing emergency?
              </h3>
              <p className="text-orange-100 mt-1">We&apos;re available 24/7 — no call out fee applies.</p>
            </div>
            <a
              href="tel:07700000000"
              className="flex-shrink-0 inline-flex items-center gap-3 bg-white hover:bg-orange-50 text-orange-600 font-extrabold text-xl px-8 py-4 rounded-2xl shadow-xl transition-all duration-200 hover:scale-105 active:scale-100"
            >
              <Phone className="w-6 h-6" />
              07700 000000
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-extrabold text-lg leading-none">Worsley Plumbing</div>
                <div className="text-orange-400 text-xs font-semibold tracking-widest uppercase mt-0.5">& Heating</div>
              </div>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed mb-5">
              Your local, reliable plumber serving Worsley and the surrounding areas of Greater Manchester. Fully qualified, Gas Safe registered, and always on call.
            </p>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
              ))}
              <span className="text-sm text-navy-300 ml-1">5.0 on Google</span>
            </div>
            <p className="text-xs text-navy-400">50+ verified reviews</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-orange-400 mb-5">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-navy-300 hover:text-white text-sm transition-colors duration-150 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-orange-500 group-hover:w-2 transition-all duration-150"></span>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-orange-400 mb-5">Areas Covered</h4>
            <ul className="space-y-2.5">
              {areas.map((area) => (
                <li key={area} className="flex items-center gap-2 text-navy-300 text-sm">
                  <MapPin className="w-3 h-3 text-orange-500 flex-shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-orange-400 mb-5">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:07700000000"
                className="flex items-center gap-3 text-white hover:text-orange-400 transition-colors duration-150 group"
              >
                <div className="w-9 h-9 rounded-lg bg-navy-800 group-hover:bg-orange-500 flex items-center justify-center transition-colors duration-150">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-navy-400">Phone</div>
                  <div className="font-bold">07700 000000</div>
                </div>
              </a>
              <div className="flex items-center gap-3 text-navy-300">
                <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <div className="text-xs text-navy-400">Based in</div>
                  <div className="text-sm">Worsley, Greater Manchester</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-navy-300">
                <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <div className="text-xs text-navy-400">Hours</div>
                  <div className="text-sm">24/7 Emergency Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-navy-400 text-xs">
            &copy; {new Date().getFullYear()} Worsley Plumbing &amp; Heating. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-navy-400">
            <span>Gas Safe Registered</span>
            <span className="w-1 h-1 rounded-full bg-navy-700"></span>
            <span>Fully Insured</span>
            <span className="w-1 h-1 rounded-full bg-navy-700"></span>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
