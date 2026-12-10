import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Wei Liu · 刘威 | HKUST (Guangzhou)',
  description:
    'Wei Liu researches robot perception and control at HKUST (Guangzhou) and expects to begin a PhD in Artificial Intelligence in January 2027.',
  icons: { icon: '/favicon.svg' },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
