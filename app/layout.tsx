import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WINTALLtoALL — The Shade We Forgot',
  description: 'An interactive story about trees, clean air, and what we leave behind.',
  openGraph: {
    title: 'WINTALLtoALL — The Shade We Forgot',
    description: 'Plant today… so we live tomorrow.',
    url: 'https://wintalltoall.org',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
