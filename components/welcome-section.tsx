import Image from "next/image"

export function WelcomeSection() {
  return (
    <section className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          <div className="w-full lg:w-2/5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/images/golden.png"
                alt="Golden Buddha Dordenma statue close up"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
          <div className="w-full text-center lg:w-3/5 lg:text-left">
            <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
              Welcome to Buddha Dordenma
            </h2>
            <div className="mt-3 flex justify-center lg:justify-start">
              <div className="h-1 w-20 rounded-full bg-primary" />
            </div>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              The Buddha Dordenma statue stands as a monumental symbol of compassion
              and spiritual awakening in the heart of Bhutan. Conceived with the
              noble aspiration to preserve the Buddha{"'"}s teachings and bring peace
              to the kingdom, this 169-foot gilded bronze statue represents the
              culmination of faith, devotion, and international cooperation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
