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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              number: "01",
              title: "The Role of the Monastic Body",
              text: "The Monastic Body, or Zhung Dratshang, plays a crucial role in the daily rituals, annual ceremonies, and the preservation of the sacred site. The land for Kuensel Phodrang, 140 acres in total, was allotted to remain in the name of the monastic community for as long as it endures, ensuring the perpetual flourishing of the Buddha's teachings.",
            },
            {
              number: "02",
              title: "Inner Sanctum and Relics",
              text: "The statue's throne and lotus seat contain five stories of temple rooms, including the Kunrig Lhakhang and the Medicine Buddha Temple. These temples house a total of 125,000 golden Buddha statues, along with sacred relics, statues of the Eight Great Bodhisattvas, and the complete Kangyur and Tengyur scriptures.",
            },
            {
              number: "03",
              title: "Dedication of Merit",
              text: "The entire project is a grand dedication of merit to the enlightenment of all sentient beings, and a humble attempt to repay the boundless kindness of the successive Druk Gyalpos. The merit is dedicated to the long life of the Royal Family, the flourishing of the dual system of Dharma and governance, and the pacification of all obstacles.",
            },
          ].map((card) => (
            <div
              key={card.number}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg sm:p-8"
            >
              <span className="font-serif text-3xl font-bold text-primary/30">
                {card.number}
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
