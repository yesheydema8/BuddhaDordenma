import { BookOpen, Landmark, Heart } from "lucide-react"

export function MonasticSection() {
  return (
    <section id="monastic" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          The Monastic Body and Spiritual Lineage
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          The Kuensel Phodrang is a living heritage, sustained by the devotion
          and practice of the Monastic Body, under the guidance of His Holiness
          the Je Khenpo and the spiritual leadership of Thrizin Rinpoche.
        </p>

        {/* Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border-t-4 border-[#1b3a6b] bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:p-8">
            <BookOpen className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-secondary">
              The Role of the Monastic Body
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The Monastic Body, or Zhung Dratshang, plays a crucial role in the
              daily rituals, annual ceremonies, and the preservation of the
              sacred site. The land for Kuensel Phodrang, 140 acres in total,
              was allotted to remain in the name of the monastic community for
              as long as it endures, ensuring the perpetual flourishing of the
              Buddha{"'"}s teachings.
            </p>
          </div>

          <div className="rounded-xl border-t-4 border-[#1b3a6b] bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:p-8">
            <Landmark className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-secondary">
              Inner Sanctum and Relics
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The statue{"'"}s throne and lotus seat contain five stories of
              temple rooms, including the Kunrig Lhakhang and the Medicine
              Buddha Temple. These temples house a total of 125,000 golden
              Buddha statues, along with sacred relics, statues of the Eight
              Great Bodhisattvas, and the complete Kangyur and Tengyur
              scriptures, serving as an unsurpassed foundation for the
              well-being of the Dharma and sentient beings.
            </p>
          </div>

          <div className="rounded-xl border-t-4 border-[#1b3a6b] bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:col-span-2 sm:p-8 lg:col-span-1">
            <Heart className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-secondary">
              Dedication of Merit
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The entire project is a grand dedication of merit to the
              enlightenment of all sentient beings, and a humble attempt to
              repay the boundless kindness of the successive Druk Gyalpos. The
              merit is dedicated to the long life of the Royal Family, the
              flourishing of the dual system of Dharma and governance, and the
              pacification of all obstacles in Bhutan and the world.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
