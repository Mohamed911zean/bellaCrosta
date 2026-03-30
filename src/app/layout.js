import {AppProvider} from "@/components/AppContext";
import Header from "@/components/layout/Header";
import { Roboto } from 'next/font/google'
import './globals.css'
import {Toaster} from "react-hot-toast";

const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'] })

export const metadata = {
  title: 'Bella Crosta — Fresh Pizza Delivered',
  description: 'Order the best pizza in town, delivered fresh to your door. Bella Crosta — where every crust tells a story.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={roboto.className}>
        <main className="max-w-4xl mx-auto p-4">
          <AppProvider>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontSize: '14px',
                },
              }}
            />
            <Header />
            {children}
            <footer className="border-t p-8 text-center text-gray-400 mt-16 text-sm">
              &copy; {new Date().getFullYear()} Bella Crosta. All rights reserved.
            </footer>
          </AppProvider>
        </main>
      </body>
    </html>
  )
}
