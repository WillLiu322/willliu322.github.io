import type { Metadata } from 'next';
import { getHomepageMetadata } from '../homepage-copy';
import '../globals.css';

export const metadata: Metadata = getHomepageMetadata('en');

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
