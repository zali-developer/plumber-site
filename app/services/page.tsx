import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Phone,
  Zap,
  Flame,
  Bath,
  Thermometer,
  Droplets,
  Radio,
  CheckCircle2,
  ArrowRight,
  Shield,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Plumbing & Heating Services',
  description:
    'Emergency plumbing, boiler repairs, bathroom fitting, central heating, leak detection, and radiators. Fully qualified local plumber in Worsley, Salford & Greater Manchester.',
}

const services = [
  {
    icon: Zap,
    title: 'Emergency Plumbing',
    tagline: 'Available 24 hours a day, 7 days a week',
    description:
      'Plumbing emergencies don\'t wait for business hours. Whether you have a burst pipe, major leak, or flooding, I\'ll be on site as quickly as possible to minimise damage and get things sorted.',
    features: [
      'Burst pipe repair',
      'Emergency leak fixing',
      'Overflow issues',
      'Blocked drains',
      'Stopcock replacement',
      'Same-day response',
    ],
    urgent: true,
  },
  {
    icon: Flame,
    title: 'Boiler Repairs & Servicing',
    tagline: 'Gas Safe registered — all makes and models',
    description:
      'A faulty boiler is stressful, especially in winter. I\'m Gas Safe registered to work on all types of gas boilers. Whether it\'s a fault code, loss of pressure, or no hot water, I\'ll diagnose and fix it properly.',
    features: [
      'Boiler breakdown diagnosis',
      'Gas Safe certified repairs',
      'Annual boiler servicing',
      'Landlord safety certificates (CP12)',
      'Pressure & pilot light issues',
      'Parts sourced and fitted',
    ],
  },
  {
    icon: Bath,
    title: 'Bathroom Fitting',
    tagline: 'Full installations from start to finish',
    description:
      'From a simple toilet replacement to a complete bathroom refit, I handle the full job. I work tidily and to a high standard, and I can help coordinate tiling, electrics, and other trades if needed.',
    features: [
      'Full bathroom installations',
      'En-suite & wet room fitting',
      'Shower & bath replacement',
      'Toilet & basin fitting',
      'Taps & wastes',
      'Supply & fit or fit only',
    ],
  },
  {
    icon: Thermometer,
    title: 'Central Heating',
    tagline: 'Keep your home warm and efficient',
    description:
      'Central heating systems need regular attention to stay efficient. I install new systems, upgrade existing ones, and carry out power flushes to remove sludge and restore heating performance.',
    features: [
      'Full system installation',
      'System upgrades',
      'Power flushing',
      'Thermostat & controls',
      'Underfloor heating connections',
      'Annual maintenance plans',
    ],
  },
  {
    icon: Droplets,
    title: 'Leak Detection',
    tagline: 'Find it. Fix it. No unnecessary damage.',
    description:
      'Hidden leaks can cause serious structural damage over time. Using modern detection methods, I locate the source of leaks with minimal disruption, then repair them cleanly and properly.',
    features: [
      'Trace & access surveys',
      'Thermal imaging',
      'Water meter testing',
      'Under-slab leak location',
      'Pipe pressure testing',
      'Insurance-ready reports',
    ],
  },
  {
    icon: Radio,
    title: 'Radiators',
    tagline: 'Supply, fit, balance, and repair',
    description:
      'Cold spots on radiators, noisy systems, or rooms that just won\'t heat up — all common problems I can fix quickly. I also supply and fit new radiators to update your system.',
    features: [
      'New radiator supply & fit',
      'Radiator replacement',
      'Bleeding & balancing',
      'Thermostatic valve (TRV) fitting',
      'Radiator removal for decorating',
      'Cold spot diagnosis',
    ],
  },
]

export default function ServicesPage() {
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
              Services
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              Plumbing & Heating Services
            </h1>
            <p className="text-navy-200 text-lg leading-relaxed mb-8">
              A full range of plumbing and heating services for homeowners and landlords across Worsley, Salford, and Greater Manchester.
            </p>
            <a href="tel:07700000000" className="btn-primary text-base px-7 py-3.5 rounded-xl">
              <Phone className="w-5 h-5" />
              Call for a Free Quote: 07700 000000
            </a>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={service.title} className="card p-7 md:p-10 group">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Icon + title col */}
                    <div className="md:w-64 flex-shrink-0">
                      <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-4">
                        <div className="w-14 h-14 rounded-xl bg-orange-50 group-hover:bg-orange-500 flex items-center justify-center text-orange-500 group-hover:text-white transition-all duration-300 flex-shrink-0">
                          <Icon className="w-7 h-7" />
                        </div>
                        <div>
                          <h2 className="text-xl md:text-2xl font-extrabold text-navy-900">{service.title}</h2>
                          <p className="text-orange-500 text-sm font-medium mt-0.5">{service.tagline}</p>
                        </div>
                      </div>
                      {service.urgent && (
                        <div className="hidden md:flex items-center gap-2 mt-5 bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold px-4 py-2.5 rounded-xl">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                          </span>
                          24/7 Available
                        </div>
                      )}
                    </div>

                    {/* Content col */}
                    <div className="flex-1 min-w-0">
                      {service.urgent && (
                        <div className="flex md:hidden items-center gap-2 mb-4 bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold px-3 py-2 rounded-lg w-fit">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                          </span>
                          24/7 Available
                        </div>
                      )}
                      <p className="text-navy-600 leading-relaxed mb-6">{service.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2.5 text-navy-700 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <p className="text-navy-500 text-sm">
                          Interested in this service?
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <a
                            href="tel:07700000000"
                            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold text-sm transition-colors duration-150"
                          >
                            <Phone className="w-4 h-4" />
                            Call Now
                          </a>
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-150"
                          >
                            Get a Quote
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 mb-3">
            Not sure what you need?
          </h2>
          <p className="text-navy-500 mb-7">
            Give us a call and describe the problem — we&apos;ll advise you honestly and fairly with no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:07700000000" className="btn-primary px-7 py-3.5 rounded-xl">
              <Phone className="w-5 h-5" />
              07700 000000
            </a>
            <Link href="/contact" className="btn-outline-navy px-7 py-3.5 rounded-xl">
              Send a Message
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
