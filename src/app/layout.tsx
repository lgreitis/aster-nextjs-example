import type { Metadata } from 'next';
import './page.css';

export const metadata: Metadata = {
  title: 'Aster Next.js Example',
  description: 'A small Next.js application deployed with Aster.',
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
