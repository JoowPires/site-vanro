import React from 'react'
import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="py-20 bg-brand-primary text-white text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
          Transforme Suas Ideias em Realidade
        </h2>
        <p className="text-xl md:text-2xl font-body mb-10 max-w-3xl mx-auto leading-relaxed">
          Descubra a diferença de trabalhar com tecidos que inspiram e perduram.
        </p>
        <Link
          href="https://web.whatsapp.com/"
          className="inline-block bg-brand-accent text-white font-body font-bold py-4 px-10 rounded-full shadow-lg hover:bg-opacity-90 transition-colors duration-300 text-lg"
        target='blank'
        >
          Entre em Contato Agora
        </Link>
      </div>
    </section>
  )
}