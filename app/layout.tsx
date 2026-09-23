import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nexus Elementary | A Place to Grow',
  description: 'A modern, secure, and joyful digital campus for the next generation of learners.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // Added data-scroll-behavior to fix the HMR console warning
    <html 
      lang="en" 
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
      data-scroll-behavior="smooth" 
    >
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="font-sans antialiased text-[#1A1F2B] bg-[#FDFCF8] selection:bg-orange-200 selection:text-orange-900 overflow-x-hidden">
        
        {/* Background Layer: Soft focus blobs */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-blue-100 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse" />
          <div className="absolute top-[20%] right-[-5%] w-[35vw] h-[35vw] bg-yellow-100 rounded-full mix-blend-multiply filter blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[10%] w-[45vw] h-[45vw] bg-rose-100 rounded-full mix-blend-multiply filter blur-[100px]" />
        </div>

        <div className="relative flex min-h-screen flex-col">
          
          {/* Global Alert Bar (Optional: Consider hiding this on dashboard routes later) */}
          <div className="sticky top-0 z-[60] bg-blue-600 text-white text-center py-2 px-4 text-xs font-bold tracking-widest uppercase border-b-4 border-blue-700">
            ✨ Term 2 Enrollment is now open! 
            <button className="ml-3 underline hover:text-yellow-300 transition-colors cursor-pointer">
              Register Now
            </button>
          </div>

          {/* PRO-TIP: If you find your Dashboard looks crowded, 
            you can wrap <Header /> in a conditional that checks if the path 
            includes '/dashboard'.
          */}
          <Header />

          <main className="flex-grow">
            {children}
          </main>

            <Footer />
          
          <footer className="py-16 px-6 bg-white/50 backdrop-blur-sm border-t-2 border-dashed border-slate-200 mt-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-black text-blue-600">Nexus Elementary</h3>
                <p className="text-gray-400 text-sm mt-1">Nurturing curiosity, one child at a time.</p>
              </div>
              <div className="flex gap-6 text-slate-400 text-lg">
                <i className="fab fa-facebook hover:text-blue-600 cursor-pointer transition-colors" />
                <i className="fab fa-instagram hover:text-blue-600 cursor-pointer transition-colors" />
                <i className="fab fa-twitter hover:text-blue-600 cursor-pointer transition-colors" />
              </div>
              <p className="text-gray-400 text-xs">© 2026 Nexus Elementary School. Built for curious minds.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}