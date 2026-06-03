import type { Metadata } from 'next'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll'
import CustomCursor from '@/components/CustomCursor/CustomCursor'
import Navbar from '@/components/Navbar/Navbar'
import Preloader from '@/components/Preloader/Preloader'

export const metadata: Metadata = {
  title: {
    default: 'Portfolio — Amit Kumar | Full-Stack Developer & Designer',
    template: '%s | Portfolio',
  },
  description:
    'Full-stack developer and digital designer crafting high-performance web experiences for global clients. Available for freelance projects.',
  keywords: ['Full-Stack Developer', 'Web Designer', 'Freelancer', 'Next.js', 'FastAPI', 'UI/UX'],
  authors: [{ name: 'Amit Kumar' }],
  creator: 'Amit Kumar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aurastudio.co',
    siteName: 'Portfolio',
    title: 'Portfolio — Amit Kumar | Full-Stack Developer & Designer',
    description:
      'Full-stack developer and digital designer crafting high-performance web experiences for global clients.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio — Amit Kumar | Full-Stack Developer & Designer',
    description:
      'Full-stack developer and digital designer crafting high-performance web experiences for global clients.',
    creator: '@aurastudio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Preloader />
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  )
}
