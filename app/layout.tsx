import type React from 'react';
import type { Metadata } from 'next';
import { Space_Grotesk, Geist_Mono } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  title: 'First Frame - Free Design Bootcamp',
  description:
    'Transform your creative potential with our free non-profit design bootcamp',
  generator: 'v0.app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${spaceGrotesk.variable} ${geistMono.variable} antialiased`}
    >
      <body className='font-sans'>
        <Suspense fallback={null}>{children}</Suspense>
        <Toaster />
      </body>
    </html>
  );
}
