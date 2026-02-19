export function SponsorsSection() {
  return (
    <section id="sponsors" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Patrons and Benefactors
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          The Buddha Dordenma project was realized through the boundless
          generosity and faith of numerous local and international patrons, a
          testament to the universal appeal of the Buddha{"'"}s teachings.
        </p>

        {/* Principal Sponsor - Featured */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-md">
          <div className="h-1.5 w-full bg-primary" />
          <div className="p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Principal Sponsor of the Main Statue
            </p>
            <h3 className="mt-3 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Mr. Peter Teo Zhang Khui Yeung
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-foreground">
                Singapore
              </span>
              <span className="rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-foreground">
                177 ft Statue
              </span>
              <span className="rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-foreground">
                900+ Tonnes of Bronze
              </span>
            </div>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Mr. Teo, a distinguished benefactor from Singapore, became the
              main sponsor after a profound spiritual experience at Mount Wutai
              in China. His generosity, amounting to over a trillion ngultrum,
              was driven by a deep faith and a commitment to creating a field of
              merit for all beings.
            </p>
          </div>
        </div>

        {/* Other Sponsors Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Mr. Wang Kiam Seng & 12 Families",
              origin: "Malaysia / Hong Kong",
              contribution: "Buddha Statue's Throne",
              text: "Mr. Wang, along with thirteen devoted benefactors from Singapore, sponsored the majestic throne, which includes a two-storey temple and a lotus seat.",
            },
            {
              title: "Mr. Chan & Ms. Mabel Lee",
              origin: "Singapore",
              contribution: "Inner Body Statues & Protection Formulae",
              text: "Mr. Chan and Ms. Lee, whom Thrizin Rinpoche regards as an embodiment of Tara, offered unwavering support by sponsoring the inner parts of the statue, including the 125,000 golden Buddha statues.",
            },
            {
              title: "Diamond & Crown Sponsors",
              origin: "Singapore",
              contribution: "100-carat Diamond & 12kg Gold Crown",
              text: "The crown ornament, containing a sacred tooth relic of Buddha Kashyapa, and the 100-carat diamond on the glabella were sponsored by Mr. Phua Wee Seng, Phua Sui Yong, Yap Lan Fong, Wu King Chun, and Lui Sau Chai & Family.",
            },
          ].map((sponsor) => (
            <div
              key={sponsor.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="h-1 w-full bg-primary" />
              <div className="flex flex-1 flex-col p-6">
                <h4 className="font-serif text-lg font-semibold text-foreground">
                  {sponsor.title}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {sponsor.origin}
                  </span>
                  <span className="rounded bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    {sponsor.contribution}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                  {sponsor.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Relic Sponsors */}
        <div className="mt-10 rounded-xl border border-border bg-muted p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Relic and Support Sponsors
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            The sacred relics and inner supports were sponsored by numerous
            individuals from Singapore, Macao, Indonesia, Taiwan, Vietnam, and
            Malaysia, including: Mabel Lee Kim Lian & Family, Victoria Low Meow
            Hoon & Family, Norman Winata & Family, and Tan Sri David Kong and
            Family.
          </p>
        </div>
      </div>
    </section>
  )
}
