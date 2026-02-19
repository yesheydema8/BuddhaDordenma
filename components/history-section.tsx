"use client"

import { useState } from "react"
import Image from "next/image"

const timelineData = [
  {
    year: "Ancient",
    title: "Prophecy of Dorje Lingpa",
    image: "/images/dorjilingpa.jpg",
    description:
      "The construction of the Buddha Dordenma fulfills an ancient prophecy from Terton Dorje Lingpa and Drubwang Lama Sonam Zangpo, foretelling that a great image of the Buddha built at the boundary of Wang and Paro (Wangpar Tsam) would avert war, disease, and bring peace to the Kingdom of Bhutan.",
    sponsors: "Prophecy and Spiritual Guidance",
    quote:
      '"If a statue of the Buddha is built at Wangpar Tsam, it will temporarily avert war and, ultimately, bring peace to the world." - Terton Dorje Lingpa',
  },
  {
    year: "~1990",
    title: "Vision of Thrizin Rinpoche",
    image: "",
    description:
      "The initial seed for constructing the statue was planted by His Eminence Thrizin Rinpoche Tshering Wangdi, Chairman of the Menjong Choethuen Tshogpa. His vision was to create a marvelous image of the Victorious One, an image that liberates upon seeing, to benefit all sentient beings.",
    sponsors: "Thrizin Rinpoche and Early Patrons",
    quote:
      '"The root of Dharma is the Bodhicitta mind, and the practice of love and compassion must be cultivated." - Thrizin Rinpoche',
  },
  {
    year: "2005",
    title: "Royal Approval & Groundbreaking",
    image: "",
    description:
      "Following the command of His Holiness the 70th Je Khenpo, Truelku Jigme Choeda, and a royal decree from His Majesty the Fourth Druk Gyalpo, the project received final approval. The groundbreaking ceremony was held on the 8th day of the 10th lunar month, marked by a rainbow encircling the sun\u2014an auspicious sign.",
    sponsors: "Royal Patronage, Spiritual Leadership, Bhutanese Government",
    quote:
      '"This vision is not just for Bhutan, but for the world." - Lam Tshering Wangdi',
  },
  {
    year: "2006",
    title: "Construction Begins in Nanjing",
    image: "/images/2construction.jpg",
    description:
      "After an extensive search, the casting was entrusted to master artisans Mr. Mi and Mr. Li in Nanjing, China. The statue was constructed from over 900 tonnes of bronze and precious metals, including 12kg of pure gold for the crown ornament.",
    sponsors: "Mr. Peter Teo (Principal Sponsor), International Donors",
    quote:
      '"The statue rises as a beacon of hope for all sentient beings." - Lam Tshering Wangdi',
  },
  {
    year: "2015",
    title: "Grand Inauguration",
    image: "/images/4.jpg",
    description:
      "The Buddha Dordenma was officially inaugurated on September 25, 2015. The meditation hall beneath the statue contains 100,000 eight-inch-tall and 25,000 twelve-inch-tall gold-gilded Buddha statues, fulfilling the vision of the benefactors.",
    sponsors: "All International Donors and Contributors",
    quote:
      '"Today, we celebrate the completion of this sacred vision." - His Majesty',
  },
  {
    year: "Present",
    title: "Living Heritage & Center of Peace",
    image: "/images/20.jpeg",
    description:
      "Today, Kuensel Phodrang continues to be a center of devotion, meditation, and cultural celebration. Annual ceremonies are held, and the site serves as a powerful source of merit, ensuring the flourishing of the Dharma and the well-being of the nation.",
    sponsors: "Local Monastic Body, Bhutanese Community",
    quote: '"The Buddha continues to inspire peace and prosperity for all."',
  },
]

interface ModalData {
  title: string
  year: string
  image: string
  description: string
  sponsors: string
  quote: string
}

export function HistorySection() {
  const [modal, setModal] = useState<ModalData | null>(null)

  return (
    <section id="history" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          History & Prophecy
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          The construction of the Buddha Dordenma is the fulfillment of an
          ancient prophecy, a journey of spiritual vision, and a testament to
          unwavering faith.
        </p>

        {/* Vertical Timeline */}
        <div className="relative mt-16">
          {/* Center line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:left-1/2 md:block" />
          <div className="absolute left-6 top-0 block h-full w-px bg-border md:hidden" />

          <div className="flex flex-col gap-12">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <div
                  key={item.year}
                  className="relative flex items-start gap-6 md:gap-0"
                >
                  {/* Mobile: dot on left */}
                  <div className="relative z-10 flex-shrink-0 md:hidden">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-card shadow-md">
                      <span className="text-xs font-bold text-primary">
                        {item.year.replace("~", "")}
                      </span>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden w-full md:flex">
                    {/* Left column */}
                    <div
                      className={`flex w-1/2 ${isEven ? "justify-end pr-10" : "justify-end pr-10"}`}
                    >
                      {isEven ? (
                        <button
                          onClick={() =>
                            setModal({
                              title: item.title,
                              year: item.year,
                              image: item.image,
                              description: item.description,
                              sponsors: item.sponsors,
                              quote: item.quote,
                            })
                          }
                          className="group w-full max-w-md rounded-xl border border-border bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                        >
                          <p className="text-sm font-bold text-primary">
                            {item.year}
                          </p>
                          <h3 className="mt-1 font-serif text-lg font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                            {item.description}
                          </p>
                          <span className="mt-3 inline-block text-xs font-semibold text-primary">
                            Read more
                          </span>
                        </button>
                      ) : (
                        <div />
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="relative z-10 flex flex-shrink-0 items-start justify-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-card shadow-md">
                        <div className="h-3 w-3 rounded-full bg-primary" />
                      </div>
                    </div>

                    {/* Right column */}
                    <div className="flex w-1/2 pl-10">
                      {!isEven ? (
                        <button
                          onClick={() =>
                            setModal({
                              title: item.title,
                              year: item.year,
                              image: item.image,
                              description: item.description,
                              sponsors: item.sponsors,
                              quote: item.quote,
                            })
                          }
                          className="group w-full max-w-md rounded-xl border border-border bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                        >
                          <p className="text-sm font-bold text-primary">
                            {item.year}
                          </p>
                          <h3 className="mt-1 font-serif text-lg font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                            {item.description}
                          </p>
                          <span className="mt-3 inline-block text-xs font-semibold text-primary">
                            Read more
                          </span>
                        </button>
                      ) : (
                        <div />
                      )}
                    </div>
                  </div>

                  {/* Mobile card */}
                  <button
                    onClick={() =>
                      setModal({
                        title: item.title,
                        year: item.year,
                        image: item.image,
                        description: item.description,
                        sponsors: item.sponsors,
                        quote: item.quote,
                      })
                    }
                    className="flex-1 rounded-xl border border-border bg-card p-5 text-left shadow-sm transition-all hover:shadow-md md:hidden"
                  >
                    <p className="text-sm font-bold text-primary">
                      {item.year}
                    </p>
                    <h3 className="mt-1 font-serif text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                    <span className="mt-2 inline-block text-xs font-semibold text-primary">
                      Read more
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="animate-fade-in-up relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl bg-card p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close"
            >
              {"\u00d7"}
            </button>
            <p className="text-sm font-bold text-primary">{modal.year}</p>
            <h3 className="mt-1 font-serif text-xl font-bold text-foreground sm:text-2xl">
              {modal.title}
            </h3>
            {modal.image && (
              <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={modal.image}
                  alt={modal.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 540px"
                />
              </div>
            )}
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {modal.description}
            </p>
            <div className="mt-5 rounded-lg bg-muted p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                Key Sponsors
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {modal.sponsors}
              </p>
            </div>
            <blockquote className="mt-5 border-l-4 border-primary pl-4 text-base italic text-muted-foreground">
              {modal.quote}
            </blockquote>
          </div>
        </div>
      )}
    </section>
  )
}
