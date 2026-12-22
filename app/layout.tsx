import './globals.css';
import type { Metadata } from 'next';
import { Dela_Gothic_One, Figtree, Silkscreen } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const display = Dela_Gothic_One({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });
const pixel = Silkscreen({ subsets: ['latin'], weight: '400', variable: '--font-pixel' });

const title = 'Gaurav Jha, AI/ML engineer';
const description = 'I build AI tools that watch, listen and play: a stream clipper, eyes and ears for Claude Code, an LLM cache compressor and more.';

export const metadata: Metadata = {
  metadataBase: new URL('https://dev-portfolio-mu-taupe.vercel.app'),
  title: { default: title, template: '%s | Gaurav Jha' },
  description,
  themeColor: '#ffc821',
  openGraph: { title, description, type: 'website', url: '/', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${pixel.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
