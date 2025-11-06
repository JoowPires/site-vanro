import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from './components/Header' // <-- ESTA LINHA IMPORTA A NAVBAR
import Footer from './components/Footer' // <-- ESTA LINHA IMPORTA O RODAPÉ

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tecidos Nobres - Qualidade e Tradição',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body 
        className="font-body bg-brand-secondary text-brand-dark"
        suppressHydrationWarning={true} 
      >
        <Header /> {/* <-- ESTA LINHA RENDERIZA A NAVBAR */}
        <main>{children}</main>
        <Footer /> {/* <-- ESTA LINHA RENDERIZA O RODAPÉ */}
      </body>
    </html>
  )
}