'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ProcessStep {
  id: number
  title: string
  description: string
  icon: string
}

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  const steps: ProcessStep[] = [
    {
      id: 1,
      title: 'Výběr Kmene',
      description: 'Pečlivě vybíráme masivní kmeny s jedinečnou kresbou a charakterem. Každý kus dřeva má svůj příběh.',
      icon: '🌲'
    },
    {
      id: 2,
      title: 'Příprava Dřeva',
      description: 'Dřevo sušíme a opracováváme s respektem k jeho přirozené struktuře. Zdůrazňujeme každou prasklinu a nedokonalost.',
      icon: '🪚'
    },
    {
      id: 3,
      title: 'Design & Plánování',
      description: 'Navrhujeme tok pryskyřice tak, aby dokonale doplnil přírodní kresbu dřeva. Každý kus je originál.',
      icon: '✏️'
    },
    {
      id: 4,
      title: 'Lití Epoxidu',
      description: 'Ručně mícháme a lijeme pryskyřici ve vrstvách. Proces trvá několik dnů kvůli dokonalému vytvrzení.',
      icon: '💧'
    },
    {
      id: 5,
      title: 'Broušení',
      description: 'Postupně odhalujeme hloubku materiálu pomocí broušení v několika stupních jemnosti.',
      icon: '⚙️'
    },
    {
      id: 6,
      title: 'Leštění',
      description: 'Finální leštění vytváří zrcadlový povrch, který odhaluje celou krásu skrytou v materiálu.',
      icon: '✨'
    }
  ]

  useEffect(() => {
    if (!containerRef.current) return

    const stepElements = containerRef.current.querySelectorAll('.process-step')
    
    stepElements.forEach((step, index) => {
      gsap.fromTo(step,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            end: 'top 30%',
            onEnter: () => setActiveStep(index),
            onEnterBack: () => setActiveStep(index),
          }
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section className="py-32 bg-gradient-to-b from-anthracite to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-smokyBlue rounded-full blur-3xl" />
      </div>

      <div ref={containerRef} className="container mx-auto px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-light mb-6">
            Proces Tvorby
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Od výběru kmene po leštění – každý krok je umění samo o sobě
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber via-smokyBlue to-resin transform -translate-x-1/2" />

          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`process-step relative mb-20 ${
                index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
              }`}
            >
              <div className="glassmorphism rounded-2xl p-8 relative group hover:bg-white/10 transition-all duration-500">
                {/* Timeline dot */}
                <div className={`absolute w-4 h-4 bg-amber rounded-full border-4 border-anthracite
                  ${index % 2 === 0 
                    ? 'md:right-0 md:translate-x-[calc(50%+2rem)] left-0 -translate-x-2' 
                    : 'md:left-0 md:-translate-x-[calc(50%+2rem)] left-0 -translate-x-2'
                  } top-10 transition-all duration-500
                  ${activeStep === index ? 'scale-150 bg-white shadow-lg shadow-amber' : ''}
                `} />

                {/* Icon */}
                <div className="text-6xl mb-4 filter grayscale group-hover:grayscale-0 transition-all duration-500">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-amber">
                  {step.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {step.description}
                </p>

                {/* Step number */}
                <div className={`absolute text-8xl font-bold text-white/5
                  ${index % 2 === 0 ? 'md:left-8 right-8' : 'md:right-8 right-8'}
                  bottom-4`}>
                  {String(step.id).padStart(2, '0')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
