'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Logo from './Logo'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!heroRef.current || !logoRef.current || !imageRef.current) return

    // Logo scale and fade animation on scroll
    gsap.to(logoRef.current, {
      scale: 0.5,
      opacity: 0.3,
      y: -100,
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      }
    })

    // Image reveal animation
    gsap.fromTo(imageRef.current,
      { 
        scale: 1.2,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      }
    )

    // Title reveal with masking effect
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll('.char')
      gsap.fromTo(chars,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
          }
        }
      )
    }
  }, [])

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))
  }

  return (
    <div ref={heroRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Logo that fades out */}
        <div ref={logoRef} className="absolute z-20">
          <Logo size="lg" />
        </div>

        {/* Background image that fades in */}
        <div 
          ref={imageRef}
          className="absolute inset-0 z-10"
          style={{
            background: 'linear-gradient(rgba(26, 26, 26, 0.7), rgba(26, 26, 26, 0.3)), url("data:image/svg+xml,%3Csvg width=\'800\' height=\'600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'wood\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%233D5A73;stop-opacity:1\' /%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E9F;stop-opacity:1\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23D4A574;stop-opacity:0.8\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill=\'url(%23wood)\' width=\'800\' height=\'600\'/%3E%3Cpath d=\'M0,300 Q200,250 400,300 T800,300\' stroke=\'rgba(255,255,255,0.1)\' stroke-width=\'2\' fill=\'none\'/%3E%3Cpath d=\'M0,350 Q200,320 400,350 T800,350\' stroke=\'rgba(255,255,255,0.05)\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Tagline */}
        <h1 
          ref={titleRef}
          className="absolute bottom-32 z-20 text-3xl md:text-5xl font-light text-center px-8 max-w-4xl"
        >
          {splitText('Zastavte čas v hloubce dřeva')}
        </h1>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 z-20 flex flex-col items-center gap-2">
          <p className="text-sm text-gray-400 uppercase tracking-wider">Objevte</p>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-amber rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  )
}
