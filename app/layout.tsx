import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gaurav Jha - Backend & AI/ML Engineer',
  description: 'Backend-focused Full Stack Engineer specializing in FastAPI, ML model deployment, automation workflows, and cloud-native architecture.',
  keywords: ['backend', 'ai', 'ml', 'fastapi', 'python', 'cloud', 'systems'],
  openGraph: {
    title: 'Gaurav Jha - Backend & AI/ML Engineer',
    description: 'I build scalable backend systems and AI-powered automation pipelines that ship to production.',
    type: 'website',
    url: 'https://gauravjha.com',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gaurav Jha - Backend & AI/ML Engineer',
    description: 'Building scalable backend systems and AI-powered automation pipelines.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
