import type { Metadata } from 'next';
import { Epilogue, Inter } from 'next/font/google';
import './globals.css';

const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '800', '900'],
  variable: '--font-epilogue',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TrueReview -- Know The Truth Behind Every Product Review',
  description: 'Paste any product URL. TrueReview strips fake reviews and gives you the honest trust score in seconds. Free. No signup required.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${epilogue.variable} ${inter.variable}`}>
      <body className="bg-white text-[#1A1A1A] font-inter antialiased">
        {children}
      </body>
    </html>
  );
}
