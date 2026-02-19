import { CalendarDays, Sparkles, Globe } from "lucide-react"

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

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {/* Annual Sacred Ceremonies */}
          <div className="rounded-xl border-l-4 border-primary bg-muted p-6 shadow-sm sm:p-8">
            <CalendarDays className="h-10 w-10 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
              Annual Sacred Ceremonies
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Following the successful inauguration, a grand annual religious
              ceremony is held without interruption. It is Thrizin Lama{"'"}s
              aspiration that the Monastic Body, led by His Holiness the Je Khen
              Rinpoche, will continue to conduct a seven-day great prayer
              ceremony and a ten-day Tshogkhor offering of Tsogkhor and
              Tshe-wang ceremonies each year for the kingdom and the teachings in
              general.
            </p>
          </div>

          {/* Perpetual Flourishing */}
          <div className="rounded-xl border-l-4 border-accent bg-muted p-6 shadow-sm sm:p-8">
            <Sparkles className="h-10 w-10 text-accent" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
              Perpetual Flourishing of Dharma
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The statue is dedicated to ensuring that even if the Dharma fades
              or becomes obscured in other parts of the world, it may continue
              to flourish in Bhutan. It serves as a beacon of Dharma, radiating
              the light of the teachings to the world, and is a gesture of great
              auspiciousness in connection with Bhutan{"'"}s three historic
              milestones: the centenary of the monarchy, the coronation of the
              Fifth Druk Gyalpo, and the introduction of parliamentary
              democracy.
            </p>
          </div>

          {/* Global Harmony */}
          <div className="rounded-xl border-l-4 border-secondary bg-muted p-6 shadow-sm sm:p-8">
            <Globe className="h-10 w-10 text-secondary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
              Vision for Global Harmony
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The overarching purpose is a call for close cooperation and
              harmony{"\u2014"}where, instead of harming one another, all beings
              act with sincere purity of heart. The aspiration is to pacify all
              calamities of bad times{"\u2014"}earthquakes, fires, floods,
              storms, epidemics, famine, and warfare{"\u2014"}and for people to
              live in peace and security under the protection of the Buddha{"'"}s
              blessings.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
