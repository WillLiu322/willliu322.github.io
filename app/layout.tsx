import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Wei Liu · 刘威 | HKUST(GZ)',
  description:
    'Wei Liu is a research assistant at HKUST(GZ) and expects to begin a PhD in Artificial Intelligence in January 2027.',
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
