import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import {
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Shield,
  MessageCircle,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Worsley Plumbing & Heating. Call 07700 000000 for emergency plumbing or send a message. Covering Worsley, Salford, Eccles, Walkden & Greater Manchester.',
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    primary: '07700 000000',
    secondary: 'Best way to reach us — especially for emergencies',
    action: { href: 'tel:07700000000', label: 'Call now' },
    urgent: true,
  },
  {
    icon: MapPin,
    title: 'Based In',
    primary: 'Worsley, Greater Manchester',
    secondary: 'Covering Salford, Eccles, Walkden & surrounding areas',
  },
  {
    icon: Clock,
    title: 'Hours',
    primary: 'Mon–Fri: 7am – 7pm',
    secondary: '24/7 emergency line always available',
  },
  {
    icon: MessageCircle,
    title: 'Message Us',
    primary: 'Use the form below',
    secondary: 'We aim to respond within a few hours',
  },
]

const areas = [
  'Worsley', 'Salford', 'Eccles', 'Walkden', 'Monton',
  'Boothstown', 'Little Hulton', 'Irlam', 'Cadishead',
  'Swinton', 'Pendlebury', 'Ordsall', 'Peel Green', 'Winton',
]

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern"></div>
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-navy-700/30 blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
              <Shield className="w-4 h-4" />
              Contact
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              Get in touch
            </h1>
            <p className="text-navy-200 text-lg leading-relaxed">
              For emergencies, call directly. For quotes and general enquiries, use the form below or give us a ring.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency phone banner */}
      <div className="bg-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white">
              <div className="relative">
                <Phone className="w-6 h-6" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
                </span>
              </div>
              <div>
                <div className="font-bold text-lg leading-none">Emergency? Call us now.</div>
                <div className="text-orange-100 text-sm mt-0.5">24/7 availability — we&apos;ll be there fast.</div>
              </div>
            </div>
            <a
              href="tel:07700000000"
              className="flex-shrink-0 flex items-center gap-3 bg-white text-orange-600 font-extrabold text-xl px-7 py-3 rounded-xl shadow-lg hover:bg-orange-50 transition-colors duration-150 hover:scale-105 active:scale-100"
            >
              <Phone className="w-5 h-5" />
              07700 000000
            </a>
          </div>
        </div>
      </div>

      {/* Contact grid */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Left: contact info + areas */}
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon
                return (
                  <div key={info.title} className={`card p-6 ${info.urgent ? 'border-orange-200 bg-orange-50/50' : ''}`}>
                    <div className="flex gap-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${info.urgent ? 'bg-orange-500 text-white' : 'bg-navy-900 text-orange-400'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-navy-400 uppercase tracking-wide mb-0.5">{info.title}</div>
                        <div className={`font-bold ${info.urgent ? 'text-orange-600 text-xl' : 'text-navy-900 text-base'}`}>
                          {info.action ? (
                            <a href={info.action.href} className="hover:text-orange-700 transition-colors duration-150">{info.primary}</a>
                          ) : info.primary}
                        </div>
                        <div className="text-navy-500 text-sm mt-0.5 leading-snug">{info.secondary}</div>
                      </div>
                    </div>
                  </div>
                )
              })}

              {/* Areas covered */}
              <div className="card p-6">
                <h3 className="font-bold text-navy-900 text-base mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  Areas We Cover
                </h3>
                <div className="flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 bg-navy-50 text-navy-700 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-navy-100"
                    >
                      <CheckCircle2 className="w-3 h-3 text-orange-500" />
                      {area}
                    </span>
                  ))}
                </div>
                <p className="text-navy-400 text-xs mt-4">
                  Not listed? Call us — we may still cover your area.
                </p>
              </div>
            </div>

            {/* Right: contact form */}
            <div className="lg:col-span-3">
              <div className="card p-7 md:p-10">
                <h2 className="text-2xl font-extrabold text-navy-900 mb-2">Send us a message</h2>
                <p className="text-navy-500 text-sm mb-8">
                  Fill in the form and we&apos;ll get back to you as soon as possible. For urgent jobs, please call.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
