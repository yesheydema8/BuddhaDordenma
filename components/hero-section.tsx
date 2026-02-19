"use client"

import Image from "next/image"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const scrollToNext = () => {
    const welcome = document.querySelector("section:nth-of-type(2)")
    if (welcome) {
      const top = welcome.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/hero-buddha.jpg"
        alt="Buddha Dordenma Statue overlooking Thimphu Valley, complete view from base to crown"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/65" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary sm:text-sm">
          Kuensel Phodrang, Thimphu, Bhutan
        </p>
        <h1 className="mt-5 font-serif text-5xl font-bold leading-none tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">BUDDHA</span>
          <span className="mt-1 block">DORDENMA</span>
        </h1>
        <div className="mt-6 flex justify-center">
          <div className="h-px w-20 bg-primary sm:w-28" />
        </div>
        <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-white/85 sm:text-lg md:text-xl text-balance">
          A 169-foot monument of compassion and peace, fulfilling the ancient
          prophecy of Terton Dorje Lingpa
        </p>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full border border-primary/40 bg-black/30 p-2 backdrop-blur-sm transition-colors hover:bg-primary/20"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="h-6 w-6 animate-bounce-slow text-primary" />
      </button>
    </section>
  )
}
