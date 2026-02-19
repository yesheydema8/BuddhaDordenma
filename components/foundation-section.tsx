import Image from "next/image"

export function FoundationSection() {
  return (
    <section id="foundation" className="bg-muted px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Foundation
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          Our foundations are dedicated to preserving and enhancing the natural
          beauty surrounding the sacred Kuensel Phodrang, cultivating both
          flowers and trees as living offerings to the Buddha Dordenma.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* Flower Foundation */}
          <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="relative h-56 overflow-hidden sm:h-64">
              <Image
                src="/images/flower-foundation.jpg"
                alt="Sacred flower garden at Kuensel Phodrang"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-secondary">
                Flower Foundation
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The Flower Foundation is devoted to adorning the grounds of
                Kuensel Phodrang with seasonal and perennial floral displays.
                Each bloom is a living offering, symbolizing the impermanence of
                life and the beauty of the Dharma. Through community
                participation and skilled horticultural stewardship, the
                Foundation ensures that the sacred site remains a fragrant haven
                of color and tranquility for visitors and pilgrims alike.
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  Seasonal flower planting and maintenance programs
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  Community volunteer garden days and educational workshops
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  Sacred flower offering ceremonies during festivals
                </li>
              </ul>
            </div>
          </div>

          {/* Plant Foundation */}
          <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="relative h-56 overflow-hidden sm:h-64">
              <Image
                src="/images/plant-foundation.jpg"
                alt="Reforestation and native trees at Kuensel Phodrang"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-secondary">
                Plant Foundation
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The Plant Foundation focuses on reforestation, ecological
                restoration, and the planting of native Bhutanese trees across
                the 140 acres of Kuensel Phodrang. By nurturing the natural
                landscape, the Foundation supports biodiversity, contributes to
                Bhutan{"'"}s carbon-negative commitment, and creates a serene
                environment that embodies the harmony between nature and
                spiritual practice.
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                  Native tree planting and reforestation initiatives
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                  Ecological biodiversity preservation programs
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                  Environmental education and sustainability projects
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
