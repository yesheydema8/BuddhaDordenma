import Image from "next/image"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/20.jpeg"
        alt="Buddha Dordenma Statue overlooking Thimphu Valley"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60" />
      <div className="relative z-10 px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary sm:text-base">
          Kuensel Phodrang, Thimphu
        </p>
        <h1 className="mt-4 font-serif text-5xl font-bold tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">BUDDHA</span>
          <span className="block mt-1">DORDENMA</span>
        </h1>
        <div className="mt-6 flex justify-center">
          <div className="h-px w-24 bg-primary sm:w-32" />
        </div>
        <h2 className="mt-6 font-serif text-lg font-medium text-white/90 sm:text-xl md:text-2xl text-balance">
          A 169-foot monument of compassion and peace in the heart of Bhutan
        </h2>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <ChevronDown className="h-8 w-8 animate-bounce-slow text-primary/80" />
      </div>
    </section>
  )
}
