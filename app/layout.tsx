import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Court | Justice Elevated',
  description: 'Premium legal excellence. Where truth prevails and justice is crafted to perfection.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
