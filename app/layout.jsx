import { Outfit } from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] });

export const metadata = {
  title: 'TaskMaster — Team Task Manager',
  description: 'A modern team task management application built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <div className="bg-mesh" />
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
