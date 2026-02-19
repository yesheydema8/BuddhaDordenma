import Image from "next/image"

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
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 px-4 text-center">
        <h1 className="font-serif text-5xl font-bold tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">BUDDHA</span>
          <span className="block">DORDENMA</span>
        </h1>
        <h2 className="mt-4 font-serif text-xl font-medium text-primary sm:text-2xl md:text-3xl">
          Kuensel Phodrang, Thimphu, Bhutan
        </h2>
      </div>
    </section>
  )
}
