import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Phone,
  Shield,
  Award,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Flame,
  Star,
  Heart,
  Users,
  Wrench,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Worsley Plumbing & Heating — a trusted sole trader plumber based in Worsley, Greater Manchester. Gas Safe registered, fully insured, with years of local experience.',
}

const credentials = [
  {
    icon: Flame,
    title: 'Gas Safe Registered',
    desc: 'Fully certified to work safely on gas appliances, boilers, and central heating systems. Registration can be verified at GasSafeRegister.co.uk.',
    badge: 'Registration verifiable',
  },
  {
    icon: Shield,
    title: 'Fully Insured',
    desc: 'Public liability and professional indemnity insurance for your complete peace of mind. All work is fully covered.',
    badge: 'Full coverage',
  },
  {
    icon: Award,
    title: 'Fully Qualified',
    desc: 'Professionally trained and qualified with City & Guilds plumbing qualifications and years of hands-on experience.',
    badge: 'City & Guilds qualified',
  },
  {
    icon: Clock,
    title: '10+ Years Experience',
    desc: 'Over a decade of plumbing and heating experience in residential and light commercial properties across Greater Manchester.',
    badge: '500+ jobs completed',
  },
]

const values = [
  {
    icon: Heart,
    title: 'Honest & Transparent',
    desc: 'I\'ll tell you exactly what the problem is and what it costs to fix it. No surprises, no upselling.',
  },
  {
    icon: Users,
    title: 'Sole Trader — Direct Contact',
    desc: 'You deal directly with me, not a call centre. The person who answers is the person who turns up.',
  },
  {
    icon: Wrench,
    title: 'Quality Workmanship',
    desc: 'I take pride in every job, big or small. Tidy, professional, and done to last.',
  },
]

const areasDetailed = [
  'Worsley', 'Salford', 'Eccles', 'Walkden', 'Monton', 'Boothstown',
  'Little Hulton', 'Irlam', 'Cadishead', 'Swinton', 'Pendlebury', 'Ordsall',
]

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern"></div>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-navy-700/30 blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
              <Shield className="w-4 h-4" />
              About Us
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              Your local plumber in Worsley
            </h1>
            <p className="text-navy-200 text-lg leading-relaxed">
              A reliable, fully qualified sole trader based in Worsley, covering Salford, Eccles, Walkden and the wider Greater Manchester area.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-orange-500 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '500+', label: 'Jobs Completed' },
              { value: '5.0★', label: 'Google Rating' },
              { value: '24/7', label: 'Emergency Cover' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-extrabold text-white">{stat.value}</div>
                <div className="text-orange-100 text-sm mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
                My Story
              </div>
              <h2 className="section-heading mb-6">
                Trade skills, local knowledge, personal service
              </h2>
              <div className="space-y-4 text-navy-600 leading-relaxed">
                <p>
                  I started Worsley Plumbing & Heating to offer the kind of service that&apos;s become rare — a tradesman who turns up when they say, does the job properly, and charges a fair price.
                </p>
                <p>
                  As a sole trader, every job I take on is personal. My reputation is built one customer at a time, so I&apos;m invested in making sure every visit leaves you satisfied. No rushing, no corners cut.
                </p>
                <p>
                  I&apos;ve lived and worked in the Worsley area for years. That means I understand local properties, I know the area, and I&apos;m genuinely part of this community — not a national company that&apos;s just passing through.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                {[
                  'Always on time or I&apos;ll let you know',
                  'Work area left clean and tidy',
                  'Honest advice — even if it costs me the job',
                  'No surprise charges',
                  'Full written quotes on request',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-navy-700 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span dangerouslySetInnerHTML={{ __html: item }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div className="space-y-5">
              {values.map((v) => {
                const Icon = v.icon
                return (
                  <div key={v.title} className="card p-6 flex gap-5">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 flex-shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 mb-1">{v.title}</h3>
                      <p className="text-navy-500 text-sm leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                )
              })}
              <div className="card p-6 bg-navy-950 border-0">
                <div className="flex items-center gap-2 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-navy-200 text-sm italic leading-relaxed">
                  &ldquo;Really impressed. Came out same day, explained everything clearly, and the price was exactly what he quoted. Will be using again without question.&rdquo;
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <div className="w-8 h-8 rounded-full bg-navy-800 flex items-center justify-center text-orange-400 text-xs font-bold">DH</div>
                  <div>
                    <div className="text-white text-sm font-semibold">David H.</div>
                    <div className="text-navy-400 text-xs flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Worsley
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">Qualifications & Credentials</h2>
            <p className="section-subheading">Everything you need to feel confident in choosing us.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((cred) => {
              const Icon = cred.icon
              return (
                <div key={cred.title} className="card p-7 text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-navy-900 group-hover:bg-orange-500 flex items-center justify-center text-orange-400 group-hover:text-white mx-auto mb-5 transition-all duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-navy-900 text-base mb-2">{cred.title}</h3>
                  <p className="text-navy-500 text-sm leading-relaxed mb-4">{cred.desc}</p>
                  <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-green-200">
                    <CheckCircle2 className="w-3 h-3" />
                    {cred.badge}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="py-16 gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
                <MapPin className="w-4 h-4" />
                Coverage Area
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5 leading-tight">
                Serving Worsley and Greater Manchester
              </h2>
              <p className="text-navy-200 leading-relaxed mb-6">
                Based in Worsley, I cover a wide area across Salford and Greater Manchester. If you&apos;re not sure whether I cover your area, just give me a call — I&apos;ll be happy to let you know.
              </p>
              <a href="tel:07700000000" className="btn-primary">
                <Phone className="w-5 h-5" />
                Check Your Area: 07700 000000
              </a>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-navy-800/60 backdrop-blur-sm rounded-2xl border border-navy-700/50 p-8">
                <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-400" />
                  Areas We Cover
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {areasDetailed.map((area) => (
                    <div key={area} className="flex items-center gap-2 text-navy-200 text-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 mb-3">Ready to book a job?</h2>
          <p className="text-navy-500 mb-7">Call for a free, no-obligation quote or send us a message.</p>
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
