import Image from "next/image"

const features = [
  {
    title: "Sacred Geography",
    text: "Situated at the prophesied boundary of Wang and Paro (Wangpar Tsam), the site fulfills the ancient prophecy of Terton Dorje Lingpa. The confluence of the Wang Chhu and Paro Chhu rivers marks this as a place of exceptional spiritual significance.",
  },
  {
    title: "140 Acres of Sanctuary",
    text: "The grounds of Kuensel Phodrang span 140 acres of pristine hillside, free from pollution and the noise of the city below. It is a sanctuary for meditation, devotion, and the preservation of biodiversity.",
  },
  {
    title: "Gateway to Thimphu",
    text: "Overlooking the capital city from the southern mountains, Buddha Dordenma greets every visitor to Thimphu. The site is accessible by a gentle ascent and offers panoramic views of the entire valley.",
  },
]

export function LocationSection() {
  return (
    <section className="bg-card px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Location & Surroundings
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          Buddha Dordenma presides over Thimphu from the mountains, precisely as
          foretold in the sacred prophecies of Dorje Lingpa.
        </p>

        <div className="mt-14 flex flex-col gap-10 lg:flex-row lg:gap-14">
          {/* Map & Image side */}
          <div className="flex w-full flex-col gap-6 lg:w-1/2">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7080.874682882091!2d89.6351033106305!3d27.455640787010683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e1950006ac37c5%3A0x8276dcb89ec38d33!2sBuddha%20Point!5e0!3m2!1sen!2sus!4v1768121692312!5m2!1sen!2sus"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Buddha Dordenma location on Google Maps"
                className="w-full"
              />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/images/5.jpg"
                alt="Panoramic view of Buddha Dordenma and the Thimphu Valley"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-medium text-white/90">
                  Kuensel Phodrang, Thimphu, Bhutan
                </p>
              </div>
            </div>
          </div>

          {/* Features side */}
          <div className="flex w-full flex-col gap-6 lg:w-1/2">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-3 pl-11 text-base leading-relaxed text-muted-foreground">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
