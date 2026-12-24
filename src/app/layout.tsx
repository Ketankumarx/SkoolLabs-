import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SkoolLabs — Custom 3D Printing & On-Demand Manufacturing',
  description:
    'Get anything 3D printed with SkoolLabs. Upload your DXF, STL, OBJ, 3MF, STEP file or a reference image, or contact us directly to place your custom order.',
  icons: { icon: '/favicon.png' },
  openGraph: {
    title: 'SkoolLabs — Turn Your Ideas Into Reality',
    description: 'Upload a CAD/DXF file or reference image and place your custom 3D printing order.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="min-h-[72vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
