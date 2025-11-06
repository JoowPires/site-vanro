'use client' // Esta linha é MUITO IMPORTANTE para o menu mobile
import Link from 'next/link'
import { useState } from 'react'

// Ícones SVG para o menu hambúrguer
const HamburgerIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
)
const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const links = [
    { href: '/', label: 'Início' },
    { href: '#catalogo', label: 'Catálogo' },
    { href: '#diferenciais', label: 'Diferenciais' },
    { href: '#depoimentos', label: 'Depoimentos' },
    { href: '#contato', label: 'Contato' },
  ]

  return (
    <header className="bg-brand-light shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          {/* O text-brand-primary virá do globals.css */}
          <span className="text-3xl font-heading font-bold text-brand-primary">
            Tecidos Nobres
          </span>
        </Link>

        {/* Menu Desktop */}
        <ul className="hidden md:flex space-x-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-gray-text hover:text-brand-accent transition-colors text-lg font-body">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botão do Menu Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Abrir menu">
            {isMenuOpen ? (
              <CloseIcon className="h-7 w-7 text-brand-dark" />
            ) : (
              <HamburgerIcon className="h-7 w-7 text-brand-dark" />
            )}
          </button>
        </div>
      </nav>

      {/* Dropdown do Menu Mobile */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-brand-light shadow-lg md:hidden">
          <ul className="flex flex-col items-center">
            {links.map((link) => (
              <li key={link.href} className="w-full">
                <Link
                  href={link.href}
                  className="block text-center text-gray-text hover:text-brand-accent transition-colors text-lg font-body py-4 border-t border-gray-200 w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}