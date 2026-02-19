import Image from "next/image"

export function FounderSection() {
  return (
    <section id="founder" className="bg-card px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          His Eminence Thrizin Rinpoche
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>

        <div className="mt-12 flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
          {/* Photo */}
          <div className="flex w-full justify-center lg:w-2/5">
            <div className="relative overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/images/lamtseringwangdi.jpeg"
                alt="His Eminence Lam Tsering Wangdi Rinpoche"
                width={400}
                height={500}
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Details */}
          <div className="w-full lg:w-3/5">
            <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
              Chairman of Menjong Choethuen Tshogpa
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              The vision for the Buddha Dordenma statue was first conceived by
              His Eminence Thrizin Rinpoche Tshering Wangdi, Chairman of the
              Menjong Choethuen Tshogpa. Entrusted by His Holiness the 70th Je
              Khenpo, Truelku Jigme Choeda, Rinpoche undertook this monumental
              project to fulfill sacred prophecies and ensure the spiritual and
              temporal well-being of the Kingdom of Bhutan.
            </p>
            <blockquote className="mt-6 border-l-4 border-primary pl-6 text-lg italic text-muted-foreground">
              {
                '"The sole purpose of building this statue is to pacify inauspicious causes\u2014such as war and disease\u2014in all countries of the world and to foster conditions of harmony and peace."'
              }
            </blockquote>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Born in the Wood Male Horse Year (1954) on the auspicious day of
              Saga Dawa, Thrizin Rinpoche{"'"}s life has been dedicated to the
              Dharma. He was formally included among the celibate monks by the
              65th Je Khenpo Yeshey Singye and served the monastic community for
              seventeen years. Following a three-year, three-month retreat, he
              was appointed as the Chairman of the Menjong Choethuen Tshogpa,
              leading numerous philanthropic and religious projects, including
              the construction of the Buddha Dordenma.
            </p>
            <a
              href="#monastic"
              className="mt-8 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              Read More on Monastic Body
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
