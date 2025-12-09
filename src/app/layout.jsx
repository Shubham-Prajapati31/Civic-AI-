// app/layout.js
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'CivicAI - Digital Civic Behaviour Chatbot',
  description: 'Your guide to respectful and responsible digital citizenship',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}