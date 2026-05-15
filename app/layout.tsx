import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Worsley Plumbing & Heating | Local Plumber in Worsley, Salford & Greater Manchester',
    template: '%s | Worsley Plumbing & Heating',
  },
  description:
    'Fully qualified local plumber covering Worsley, Salford, Eccles, Walkden & Greater Manchester. Emergency callouts, boiler repairs, bathroom fitting, central heating. Call 07700 000000.',
  keywords: [
    'plumber Worsley',
    'emergency plumber Salford',
    'boiler repair Greater Manchester',
    'plumber Eccles',
    'plumber Walkden',
    'central heating Worsley',
    'local plumber',
    'Gas Safe plumber',
  ],
  openGraph: {
    title: 'Worsley Plumbing & Heating | Your Local Trusted Plumber',
    description:
      'Fully qualified, Gas Safe registered plumber covering Worsley, Salford, Eccles & Greater Manchester. No call out fee. Call 07700 000000.',
    type: 'website',
    locale: 'en_GB',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
