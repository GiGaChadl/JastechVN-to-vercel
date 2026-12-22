import type { Metadata } from 'next';
import { Michroma, RocknRoll_One, Zen_Maru_Gothic } from 'next/font/google';
import './globals.css';
import './retro.css';

// Retrofuturism type system (see DESIGN.md)
const michroma = Michroma({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const rocknroll = RocknRoll_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-disp',
  display: 'swap',
  preload: false,
});

const zenMaru = Zen_Maru_Gothic({
  weight: ['500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-jp',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: 'JASTECH | Vietnam Software Development Partner for Japanese Companies',
    template: '%s | JASTECH',
  },
  description:
    'JASTECH is a trusted software development partner in Vietnam for Japanese companies. We provide web development, application development, and maintenance services with transparent communication.',
  keywords: [
    'software development Vietnam',
    'Japanese company partner',
    'offshore development',
    'web development',
    'application development',
    'Vietnam IT partner',
  ],
  authors: [{ name: 'JASTECH' }],
  creator: 'JASTECH',
  publisher: 'JASTECH',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={`${michroma.variable} ${rocknroll.variable} ${zenMaru.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
