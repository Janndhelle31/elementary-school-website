import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FamilyGuide from '@/components/FamilyGuide';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });

export const metadata: Metadata = {
  title: 'Nexus Elementary School',
  description: 'A joyful, parent-friendly digital campus for an engaging elementary school experience.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans text-slate-900 antialiased overflow-x-hidden">
        <div className="relative flex min-h-screen flex-col">
          <div className="bg-gradient-to-r from-[#2f6bff] via-[#4384ff] to-[#4b7ef4] text-white text-center px-4 py-2 text-xs font-bold tracking-[0.2em] uppercase">
            Nexus Elementary • admissions open • campus visits available every Friday
          </div>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FamilyGuide />
        </div>
      </body>
    </html>
  );
}
