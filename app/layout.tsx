import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navbar/Navbar'
import Footer from '@/components/footer/Footer'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'QuickFlow Plumbing | 24/7 Emergency Plumbing Services',
  description: 'Professional plumbing services including repairs, installations, and emergency plumbing. Available 24/7. Licensed and insured plumbers.',
  keywords: 'plumber, plumbing services, emergency plumber, pipe repair, drain cleaning',

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
       <body className={inter.className} suppressHydrationWarning>
         <Providers>
           <Navbar />
           <main className="min-h-screen">
             {children}
           </main>
           <Footer />
         </Providers>
       </body>
    </html>
  )
}