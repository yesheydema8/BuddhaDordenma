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

        {/* Principal Sponsor */}
        <div className="mt-14">
          <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
            Principal Sponsor of the Main Statue
          </h3>
          <div className="mt-6 rounded-xl border-t-4 border-primary bg-card p-6 shadow-sm sm:p-8">
            <h4 className="font-serif text-lg font-semibold text-secondary">
              Mr. Peter Teo Zhang Khui Yeung
            </h4>
            <p className="mt-2 text-base text-muted-foreground">
              <strong className="text-foreground">Origin:</strong> Singapore |{" "}
              <strong className="text-foreground">Contribution:</strong> Main
              Buddha Statue (177 ft, 900+ tonnes of bronze).
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Mr. Teo, a distinguished benefactor from Singapore, became the
              main sponsor after a profound spiritual experience at Mount Wutai
              in China. His generosity, amounting to over a trillion ngultrum,
              was driven by a deep faith and a commitment to creating a field of
              merit for all beings.
            </p>
          </div>
        </div>

        {/* Throne and Inner Relics */}
        <div className="mt-14">
          <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
            Sponsors of the Throne and Inner Relics
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border-t-4 border-primary bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h4 className="font-serif text-lg font-semibold text-secondary">
                Mr. Wang Kiam Seng & 12 Families
              </h4>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong className="text-foreground">Origin:</strong>{" "}
                Malaysia/Hong Kong |{" "}
                <strong className="text-foreground">Contribution:</strong>{" "}
                Buddha Statue{"'"}s Throne.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Mr. Wang, along with thirteen devoted benefactors from
                Singapore, sponsored the majestic throne, which includes a
                two-storey temple and a lotus seat.
              </p>
            </div>

            <div className="rounded-xl border-t-4 border-primary bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h4 className="font-serif text-lg font-semibold text-secondary">
                Mr. Chan & Ms. Mabel Lee
              </h4>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong className="text-foreground">Origin:</strong> Singapore |{" "}
                <strong className="text-foreground">Contribution:</strong> Inner
                Body Statues and Protection Formulae.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Mr. Chan and Ms. Lee, whom Thrizin Rinpoche regards as an
                embodiment of Tara, offered unwavering support by sponsoring the
                inner parts of the statue, including the 125,000 golden Buddha
                statues.
              </p>
            </div>

            <div className="rounded-xl border-t-4 border-primary bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-1">
              <h4 className="font-serif text-lg font-semibold text-secondary">
                Diamond & Crown Sponsors
              </h4>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong className="text-foreground">Origin:</strong> Singapore |{" "}
                <strong className="text-foreground">Contribution:</strong>{" "}
                100-carat diamond and 12kg Gold Crown.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                The crown ornament, containing a sacred tooth relic of Buddha
                Kashyapa, and the 100-carat diamond on the glabella were
                sponsored by Mr. Phua Wee Seng, Phua Sui Yong, Yap Lan Fong, Wu
                King Chun, and Lui Sau Chai & Family.
              </p>
            </div>
          </div>
        </div>

        {/* Relic Sponsors */}
        <div className="mt-14">
          <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
            Relic and Support Sponsors
          </h3>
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
