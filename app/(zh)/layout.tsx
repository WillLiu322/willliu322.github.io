import type { Metadata } from 'next';
import { getHomepageMetadata } from '../homepage-copy';
import '../globals.css';

export const metadata: Metadata = getHomepageMetadata('zh-CN');

export default function ChineseLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
