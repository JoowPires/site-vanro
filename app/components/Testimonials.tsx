import React from 'react'
import Image from 'next/image'

const testimonials = [
  {
    name: 'Ana Cláudia',
    role: 'Designer de Moda',
    quote: 'A qualidade dos tecidos da Tecidos Nobres é um diferencial em minhas coleções. Elevam o nível de cada peça.',
    image: '/images/cliente-ana.jpg',
  },
  {
    name: 'Fernando Arquiteto',
    role: 'Arquiteto de Interiores',
    quote: 'Encontrei a variedade e o requinte que precisava para meus projetos de decoração. O atendimento é impecável!',
    image: '/images/cliente-fernando.jpg',
  },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-16">
          O Que Nossos Clientes Dizem
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-brand-light p-8 rounded-lg shadow-xl text-gray-text flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-brand-accent">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill={true}
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <p className="italic text-lg mb-6 leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>
              <p className="font-bold text-brand-primary text-xl font-heading">
                {testimonial.name}
              </p>
              <p className="text-sm text-gray-600">
                {testimonial.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}