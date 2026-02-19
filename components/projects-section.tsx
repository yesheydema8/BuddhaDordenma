export function ProjectsSection() {
  return (
    <section id="projects" className="bg-card px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Future Plans and Vision
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          The vision for Kuensel Phodrang extends beyond the completion of the
          Buddha Dordenma statue. It is a commitment to establish a perpetual
          center for Dharma, peace, and the well-being of all sentient beings.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {[
            {
              number: "01",
              title: "Annual Sacred Ceremonies",
              accent: "bg-primary",
              text: "Following the successful inauguration, a grand annual religious ceremony is held without interruption. It is Thrizin Lama's aspiration that the Monastic Body, led by His Holiness the Je Khen Rinpoche, will continue to conduct a seven-day great prayer ceremony and a ten-day Tshogkhor offering each year for the kingdom and the teachings in general.",
            },
            {
              number: "02",
              title: "Perpetual Flourishing of Dharma",
              accent: "bg-accent",
              text: "The statue is dedicated to ensuring that even if the Dharma fades or becomes obscured in other parts of the world, it may continue to flourish in Bhutan. It serves as a beacon of Dharma, radiating the light of the teachings to the world, and is a gesture of great auspiciousness in connection with Bhutan's three historic milestones.",
            },
            {
              number: "03",
              title: "Vision for Global Harmony",
              accent: "bg-secondary",
              text: "The overarching purpose is a call for close cooperation and harmony\u2014where, instead of harming one another, all beings act with sincere purity of heart. The aspiration is to pacify all calamities\u2014earthquakes, fires, floods, storms, epidemics, famine, and warfare\u2014and for people to live in peace.",
            },
          ].map((card) => (
            <div
              key={card.number}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-all duration-300 hover:shadow-lg"
            >
              <div className={`h-1.5 w-full ${card.accent}`} />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <span className="font-serif text-3xl font-bold text-primary/25">
                  {card.number}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
