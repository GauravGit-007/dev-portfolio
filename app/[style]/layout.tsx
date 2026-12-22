import '../globals.css';
import '../styles/road.css';
import '../styles/gazette.css';
import '../styles/atlas.css';
import type { Metadata } from 'next';
import { Cormorant_Infant, Dela_Gothic_One, Figtree, Old_Standard_TT, Overpass, Silkscreen, UnifrakturCook } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { RoadScene } from '@/components/road-scene';
import { StyleSwitch } from '@/components/style-switch';
import { StyleId, styles } from '@/lib/styles';

const display = Dela_Gothic_One({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });
const pixel = Silkscreen({ subsets: ['latin'], weight: '400', variable: '--font-pixel' });
// Fonts for the other designs: the browser fetches them only when a page uses them.
const road = Overpass({ subsets: ['latin'], variable: '--font-road', preload: false });
const print = Old_Standard_TT({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-print', preload: false });
const masthead = UnifrakturCook({ subsets: ['latin'], weight: '700', variable: '--font-masthead', preload: false });
const chart = Cormorant_Infant({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-chart', preload: false });
const fonts = [display, body, pixel, road, print, masthead, chart].map((f) => f.variable).join(' ');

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


export const dynamicParams = false;
export const generateStaticParams = () => styles.map((s) => ({ style: s.id }));

export default function RootLayout({ children, params }: { children: React.ReactNode; params: { style: StyleId } }) {
  return (
    <html lang="en" data-style={params.style} className={fonts}>
      <body>
        <Navbar />
        {params.style === 'road' && <RoadScene />}
        <main>{children}</main>
        <Footer />
        <StyleSwitch current={params.style} />
      </body>
    </html>
  );
}
