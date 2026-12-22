import '../globals.css';
import '../styles/road.css';
import '../styles/desktop.css';
import '../styles/motion.css';
import '../styles/universe.css';
import '../styles/multiverse.css';
import type { Metadata } from 'next';
import { Archivo, Dela_Gothic_One, Figtree, IBM_Plex_Mono, IBM_Plex_Sans, Overpass, Schibsted_Grotesk, Silkscreen } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Desktop } from '@/components/desktop/desktop';
import { MotionStage } from '@/components/motion/stage';
import { Footer } from '@/components/footer';
import { RoadScene } from '@/components/road-scene';
import { Multiverse, Presence } from '@/components/multiverse';
import { StyleId, styles } from '@/lib/styles';

const home = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-home' });
// Fonts for the other designs: the browser fetches them only when a page uses them.
const display = Dela_Gothic_One({ subsets: ['latin'], weight: '400', variable: '--font-display', preload: false });
const body = Figtree({ subsets: ['latin'], variable: '--font-body', preload: false });
const pixel = Silkscreen({ subsets: ['latin'], weight: '400', variable: '--font-pixel', preload: false });
const road = Overpass({ subsets: ['latin'], variable: '--font-road', preload: false });
const stretch = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-stretch', preload: false });
const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-plex', preload: false });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono', preload: false });
const fonts = [home, display, body, pixel, road, stretch, plex, mono].map((f) => f.variable).join(' ');

const title = 'Gaurav Jha, AI/ML engineer';
const description = 'I build AI tools that watch, listen and play: a stream clipper, eyes and ears for Claude Code, an LLM cache compressor and more.';

export const metadata: Metadata = {
  metadataBase: new URL('https://dev-portfolio-mu-taupe.vercel.app'),
  title: { default: title, template: '%s | Gaurav Jha' },
  description,
  themeColor: '#f4f5f7',
  openGraph: { title, description, type: 'website', url: '/', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
};


export const dynamicParams = false;
export const generateStaticParams = () => styles.map((s) => ({ style: s.id }));

export default function RootLayout({ children, params }: { children: React.ReactNode; params: { style: StyleId } }) {
  return (
    <html lang="en" data-style={params.style} className={fonts}>
      <body>
        <Presence />
        {params.style === 'desktop' ? (
          <>
            <Desktop /> {/* draws every page itself, as windows */}
            <div hidden>{children}</div>
          </>
        ) : (
          <>
            <Navbar />
            {params.style === 'road' && <RoadScene />}
            {params.style === 'motion' && <MotionStage />}
            <main>{children}</main>
            <Footer />
            <Multiverse current={params.style} />
          </>
        )}
      </body>
    </html>
  );
}
