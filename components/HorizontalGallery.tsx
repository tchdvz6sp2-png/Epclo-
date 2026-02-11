'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface GalleryItem {
  id: number
  title: string
  description: string
  imageUrl: string
}

export default function HorizontalGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const items: GalleryItem[] = [
    {
      id: 1,
      title: 'Epoxidový stůl River',
      description: 'Masivní dubový stůl s tekoucí řekou z modré pryskyřice',
      imageUrl: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'800\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'r1\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%238B4513\' /%3E%3Cstop offset=\'40%25\' style=\'stop-color:%23A0522D\' /%3E%3Cstop offset=\'60%25\' style=\'stop-color:%236B8E9F\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%233D5A73\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23r1)\' width=\'600\' height=\'800\'/%3E%3C/svg%3E'
    },
    {
      id: 2,
      title: 'Konferenční stolek Ocean',
      description: 'Ořechové dřevo s jantarovou pryskyřicí připomínající oceánské vlny',
      imageUrl: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'800\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'r2\' x1=\'0%25\' y1=\'0%25\' x2=\'0%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23654321\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%23D4A574\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23654321\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23r2)\' width=\'600\' height=\'800\'/%3E%3C/svg%3E'
    },
    {
      id: 3,
      title: 'Jídelní stůl Aurora',
      description: 'Jedinečný kus s třemi odstíny pryskyřice evokující polární záři',
      imageUrl: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'800\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'r3\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%234A7C7E\' /%3E%3Cstop offset=\'33%25\' style=\'stop-color:%236B8E9F\' /%3E%3Cstop offset=\'66%25\' style=\'stop-color:%23D4A574\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%233D5A73\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23r3)\' width=\'600\' height=\'800\'/%3E%3C/svg%3E'
    },
    {
      id: 4,
      title: 'Designový regál Flow',
      description: 'Kombinace tmavého dřeva a průhledné pryskyřice vytváří iluzi toku',
      imageUrl: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'800\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'r4\' x1=\'0%25\' y1=\'50%25\' x2=\'100%25\' y2=\'50%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%232F4F4F\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E9F;stop-opacity:0.5\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%232F4F4F\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23r4)\' width=\'600\' height=\'800\'/%3E%3C/svg%3E'
    },
    {
      id: 5,
      title: 'Noční stolky Harmony',
      description: 'Párové stolky s propracovaným detailem tekoucí pryskyřice',
      imageUrl: 'data:image/svg+xml,%3Csvg width=\'600\' height=\'800\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3CradialGradient id=\'r5\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23D4A574\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E9F\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23654321\' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect fill=\'url(%23r5)\' width=\'600\' height=\'800\'/%3E%3C/svg%3E'
    }
  ]

  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return

    const scrollWidth = scrollRef.current.scrollWidth
    const containerWidth = containerRef.current.offsetWidth

    gsap.to(scrollRef.current, {
      x: -(scrollWidth - containerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${scrollWidth - containerWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section className="py-20 bg-anthracite">
      <div className="container mx-auto px-8 mb-12">
        <h2 className="text-4xl md:text-6xl font-light mb-4">Portfolio</h2>
        <p className="text-gray-400 text-lg">
          Procházejte naší kolekcí jako dlouhým jídelním stolem
        </p>
      </div>
      
      <div ref={containerRef} className="overflow-hidden">
        <div ref={scrollRef} className="flex gap-8 px-8">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[80vw] md:w-[600px] h-[70vh] group cursor-pointer"
            >
              <div className="relative h-full glassmorphism rounded-2xl overflow-hidden transition-all duration-500 group-hover:scale-105">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url("${item.imageUrl}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-3xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>

                <div className="absolute top-4 right-4 text-6xl font-bold text-white/10">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
