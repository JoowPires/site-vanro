'use client'
import React, { useCallback } from 'react'
import { EmblaCarouselType } from 'embla-carousel'

type PropType = {
  emblaApi: EmblaCarouselType | undefined
  selectedIndex: number
}

export const CarouselDots: React.FC<PropType> = (props) => {
  const { emblaApi, selectedIndex } = props

  const onDotButtonClick = useCallback(
    (index: number) => {
      if (!emblaApi) return
      emblaApi.scrollTo(index)
    },
    [emblaApi],
  )

  return (
    <div className="embla__dots absolute bottom-4 left-0 right-0 z-10 flex justify-center space-x-2">
      {emblaApi &&
        emblaApi.scrollSnapList().map((_, index) => (
          <button
            onClick={() => onDotButtonClick(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === selectedIndex ? 'bg-brand-accent scale-110' : 'bg-gray-400 hover:bg-brand-secondary'
            }`}
            key={index}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
    </div>
  )
}