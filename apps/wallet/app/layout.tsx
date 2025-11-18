import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Semiosis Wallet',
  description: 'Natural Language Virtual Machine - Proof of Coherence Interface',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-gray-100">{children}</body>
    </html>
  );
}
