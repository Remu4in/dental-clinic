import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Denta Premium — Стоматология нового поколения в Алматы',
  description:
    'Премиальная стоматологическая клиника в Алматы. Имплантация, виниры, брекеты, лечение без боли. Первичная консультация бесплатно. Запишитесь онлайн.',
  keywords: 'стоматология Алматы, имплантация зубов, виниры Алматы, брекеты, лечение зубов',
  openGraph: {
    title: 'Denta Premium — Стоматология нового поколения',
    description: 'Премиальная стоматологическая клиника в Алматы',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  name: 'Denta Premium',
  description: 'Премиальная стоматологическая клиника в Алматы',
  url: 'https://dentapremium.kz',
  telephone: '+77272501020',
  email: 'info@dentapremium.kz',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Абая 150/230, БЦ «Алатау Плаза», офис 12',
    addressLocality: 'Алматы',
    addressCountry: 'KZ',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.222,
    longitude: 76.8512,
  },
  openingHours: ['Mo-Fr 09:00-21:00', 'Sa-Su 10:00-18:00'],
  priceRange: '₸₸₸',
  medicalSpecialty: 'Dentistry',
  foundingDate: '2015',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '200',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
