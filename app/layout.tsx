import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FDTS Assistant | ATC-ETC',
  description: 'AI-powered Flight Data Transfer System assistant for FAA personnel and contractors',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
