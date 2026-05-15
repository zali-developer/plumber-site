import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Phone,
  Wrench,
  Flame,
  Bath,
  Thermometer,
  Droplets,
  Radio,
  Shield,
  Clock,
  Star,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Award,
  Zap,
  ThumbsUp,
  BadgeCheck,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Local Plumber in Worsley, Salford & Greater Manchester',
  description:
    'Worsley Plumbing & Heating — your trusted local plumber. Emergency callouts, boiler repairs, bathroom fitting & central heating. Covering Worsley, Salford, Eccles & Greater Manchester.',
}

const services = [
  {
    icon: Zap,
    title: 'Emergency Plumbing',
    desc: 'Burst pipes, leaks, and flooding dealt with fast. We respond quickly so you can get back to normal.',
    highlight: true,
  },
  {
    icon: Flame,
    title: 'Boiler Repairs & Servicing',
    desc: 'Gas Safe registered engineer for all boiler makes. Annual servicing, repairs, and breakdowns.',
  },
  {
    icon: Bath,
    title: 'Bathroom Fitting',
    desc: 'Full bathroom installations from design to completion. Quality workmanship, every time.',
  },
  {
    icon: Thermometer,
    title: 'Central Heating',
    desc: 'Full system installs, power flushes, and ongoing maintenance to keep your home warm.',
  },
  {
    icon: Droplets,
    title: 'Leak Detection',
    desc: 'Advanced detection techniques to find hidden leaks without unnecessary damage.',
  },
  {
    icon: Radio,
    title: 'Radiators',
    desc: 'Supply, fit, balance, and bleed. New radiators or fixing existing ones — we do it all.',
  },
]

const trustSignals = [
  {
    icon: BadgeCheck,
    title: 'Gas Safe Registered',
    desc: 'Fully certified to work on gas appliances. Your safety is our priority.',
  },
  {
    icon: Award,
    title: 'Fully Qualified',
    desc: 'Professionally trained with years of hands-on experience across all plumbing work.',
  },
  {
    icon: Clock,
    title: 'Fast Response',
    desc: 'We aim to arrive within the hour for emergencies. No unnecessary waiting around.',
  },
  {
    icon: ThumbsUp,
    title: 'No Call Out Fee',
    desc: 'Transparent pricing with no hidden surprises. You only pay for the work done.',
  },
]

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Worsley',
    rating: 5,
    text: 'Absolutely brilliant service. Came out within the hour when our pipe burst and fixed it quickly. Really professional and tidy too. Will definitely use again.',
    date: '2 weeks ago',
  },
  {
    name: 'James T.',
    location: 'Salford',
    rating: 5,
    text: 'Our boiler broke down on a cold morning and he was here within 90 minutes. Had it fixed and was honest about the price. Highly recommended for anyone in the area.',
    date: '1 month ago',
  },
  {
    name: 'Karen L.',
    location: 'Eccles',
    rating: 5,
    text: 'Did a full bathroom refit for us. Incredible attention to detail and kept the mess to a minimum. Really pleased with the result. Great value too.',
    date: '3 weeks ago',
  },
]

const areas = ['Worsley', 'Salford', 'Eccles', 'Walkden', 'Monton', 'Boothstown', 'Little Hulton', 'Irlam']

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative gradient-navy overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-hero-pattern opacity-100"></div>

        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-navy-800/40 blur-3xl"></div>
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
          <div className="max-w-3xl">
            {/* Emergency badge */}
            <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 text-orange-400 text-sm font-semibold px-4 py-2 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
              </span>
              24/7 Emergency Callouts — No Call Out Fee
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 text-balance">
              Worsley&apos;s Trusted{' '}
              <span className="text-orange-400 relative">
                Local Plumber
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M2 8.5C50 3 100 1.5 150 4.5C200 7.5 250 9 298 5" stroke="#f97316" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-navy-200 mb-8 leading-relaxed max-w-xl">
              Fast, reliable plumbing & heating services across Worsley, Salford, Eccles, Walkden and Greater Manchester. Fully qualified, Gas Safe registered, and always on time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="tel:07700000000" className="btn-primary text-base px-7 py-4 rounded-xl text-lg shadow-xl shadow-orange-500/30">
                <Phone className="w-5 h-5" />
                Call 07700 000000
              </a>
              <Link href="/services" className="btn-secondary text-base px-7 py-4 rounded-xl text-lg border-white/20">
                View Our Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Quick trust strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {['Gas Safe Registered', 'Fully Insured', 'No Call Out Fee', 'Free Quotes'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-navy-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gray-50" style={{clipPath: 'ellipse(55% 100% at 50% 100%)' }}></div>
      </section>

      {/* TRUST SIGNALS */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {trustSignals.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="card p-5 md:p-7 text-center group">
                  <div className="trust-icon-wrap w-14 h-14 rounded-xl group-hover:bg-orange-500 transition-colors duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-navy-900 text-sm md:text-base mt-4 mb-1">{item.title}</h3>
                  <p className="text-navy-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
              <Wrench className="w-4 h-4" />
              What We Do
            </div>
            <h2 className="section-heading">Plumbing & Heating Services</h2>
            <p className="section-subheading">
              From emergency callouts to full bathroom installations — one local tradesman you can trust for everything.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.title} href="/services" className="group card p-7 flex flex-col">
                  {service.highlight && (
                    <div className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4 w-fit">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
                      24/7 Available
                    </div>
                  )}
                  <div className="service-icon-wrap">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-navy-900 font-bold text-lg mb-2">{service.title}</h3>
                  <p className="text-navy-500 text-sm leading-relaxed flex-1">{service.desc}</p>
                  <div className="flex items-center gap-1.5 text-orange-500 text-sm font-semibold mt-5 group-hover:gap-3 transition-all duration-200">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              )
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="btn-outline-navy">
              See All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="py-16 md:py-20 gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
                <Shield className="w-4 h-4" />
                About Us
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5 leading-tight">
                A local plumber you can actually trust
              </h2>
              <p className="text-navy-200 leading-relaxed mb-6 text-base md:text-lg">
                Based in Worsley, I&apos;ve been serving the local community for years. As a sole trader, you&apos;re always dealing directly with me — not a call centre or subcontractor. That means consistent, reliable work and real accountability.
              </p>
              <p className="text-navy-300 leading-relaxed mb-8">
                I&apos;m Gas Safe registered, fully insured, and take pride in leaving every job tidy. No messing about, no hidden extras — just honest work at fair prices.
              </p>
              <div className="flex flex-wrap gap-6 mb-8">
                {[
                  { value: '10+', label: 'Years Experience' },
                  { value: '500+', label: 'Jobs Completed' },
                  { value: '5★', label: 'Google Rating' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-extrabold text-orange-400">{stat.value}</div>
                    <div className="text-navy-300 text-sm mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-primary">
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex-1 w-full lg:max-w-md">
              <div className="bg-navy-800/60 backdrop-blur-sm rounded-2xl border border-navy-700/50 p-8">
                <h3 className="text-white font-bold text-lg mb-6">Areas We Cover</h3>
                <div className="grid grid-cols-2 gap-3">
                  {areas.map((area) => (
                    <div key={area} className="flex items-center gap-2 text-navy-200 text-sm">
                      <MapPin className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                      {area}
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-navy-700/50">
                  <p className="text-navy-400 text-sm mb-4">Not sure if we cover your area?</p>
                  <Link href="/contact" className="flex items-center gap-2 text-orange-400 hover:text-orange-300 text-sm font-semibold transition-colors duration-150">
                    Get in touch <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
              <Star className="w-4 h-4 fill-orange-500" />
              Google Reviews
            </div>
            <h2 className="section-heading">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <span className="text-navy-700 font-bold">5.0</span>
              <span className="text-navy-500 text-sm">· 50+ Google Reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.name} className="card p-7 flex flex-col">
                <div className="flex items-center gap-0.5 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-navy-700 text-sm leading-relaxed flex-1 mb-5 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                  <div>
                    <div className="font-semibold text-navy-900 text-sm">{review.name}</div>
                    <div className="text-navy-400 text-xs flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {review.location}
                    </div>
                  </div>
                  <div className="text-xs text-navy-400">{review.date}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-navy-500 text-sm">Reviews from Google Business Profile</p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-navy-500 text-lg mb-8">
            Whether it&apos;s an emergency or a planned job, we&apos;re here to help. One call is all it takes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:07700000000" className="btn-primary text-lg px-8 py-4 rounded-xl shadow-xl shadow-orange-500/25">
              <Phone className="w-5 h-5" />
              Call 07700 000000
            </a>
            <Link href="/contact" className="btn-outline-navy text-lg px-8 py-4 rounded-xl">
              Send a Message
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
