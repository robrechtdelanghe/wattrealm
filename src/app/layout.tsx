import type { Metadata } from 'next';
import { Inter, Cinzel } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-game',
  weight: ['400', '700', '900'],
});

export const metadata: Metadata = {
  title: 'WattRealm - Smart Trainer MMORPG',
  description: 'Turn your smart trainer into an epic MMORPG adventure',
  manifest: '/manifest.json',
  themeColor: '#f97316',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
    <body className="font-sans bg-game-bg min-h-screen">
    {children}
    </body>
    </html>
  );
}