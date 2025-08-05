import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './global.css';

const edge = localFont({
  src: 'fonts/Edges.ttf',
  display: 'swap',
  variable: '--font-edge',
});
const gastroe = localFont({
  src: 'fonts/Gastroe-Demo.otf',
  display: 'swap',
  variable: '--font-gastroe',
});

export const metadata: Metadata = {
  title: 'Exercicio Next 2',
  description: 'Fetch',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${edge.variable} ${gastroe.variable}`}>{children}</body>
    </html>
  );
}
