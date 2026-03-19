import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Career Guidance App',
  description: 'Personalized AI-powered career guidance',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
