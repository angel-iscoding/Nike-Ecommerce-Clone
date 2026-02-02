import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Jost } from 'next/font/google'

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
})

export const metadata = {
  title: 'Nike Store',
  description: 'An e-commerce platform for Nike Shoes ',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jost.className}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
