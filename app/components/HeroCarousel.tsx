'use client'
import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { EmblaCarouselType } from 'embla-carousel'
import Autoplay from 'embla-carousel-autoplay'
import { CarouselDots } from './CarouselDots'

const images = [
  {
    src: '/images/hero-seda.jpg',
    alt: 'Seda Pura para Alta Costura',
    title: 'A Elegância da Seda Pura',
    subtitle: 'Toque sublime e caimento impecável.',
  },
  {
    src: '/images/hero-linho.jpg',
    alt: 'Linho Natural e Sustentável',
    title: 'Conforto e Durabilidade do Linho',
    subtitle: 'Fibras naturais para projetos sustentáveis.',
  },
    {
    src: '/images/Todos-tecidos.jpg',
    alt: 'Traabalhamos com todos os tipos de tecidos',
    title: 'Variedade em Tecidos ',
    subtitle: 'Tudo que você precisa em um só lugar.',
  },
  
]

export default function HeroCarousel() {
  const AutoplayPlugin = (Autoplay as any).default || Autoplay
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [AutoplayPlugin({ delay: 7000 })]) 
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isMounted, setIsMounted] = useState(false) // Para correção de hidratação
  
  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    onSelect(emblaApi) 
  }, [emblaApi, onSelect])

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <section className="embla relative w-full" ref={emblaRef}>
      <div className="embla__container">
        {images.map((img, index) => (
          <div className="embla__slide" key={index}>
            <div className="relative h-[65vh] w-full"> 
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-sky-700 bg-opacity-50 flex items-center justify-center p-4">
                <div className="text-center text-white max-w-4xl">
                  <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4">
                    {img.title}
                  </h2>
                  <p className="text-lg md:text-2xl font-body mb-8">
                    {img.subtitle}
                  </p>
                  <a
                    href="#catalogo"
                    className="inline-block bg-brand-accent text-white font-bold font-body py-3 px-8 rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300"
                  >
                    Explorar Coleção
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {isMounted && <CarouselDots emblaApi={emblaApi} selectedIndex={selectedIndex} />}
    </section>
  )
}