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
      "Following the command of His Holiness the 70th Je Khenpo, Truelku Jigme Choeda, and a royal decree from His Majesty the Fourth Druk Gyalpo, the project received final approval. The groundbreaking ceremony was held on the 8th day of the 10th lunar month, marked by a rainbow encircling the sun—an auspicious sign.",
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
  image: string
  description: string
  sponsors: string
  quote: string
}

export function HistorySection() {
  const [modal, setModal] = useState<ModalData | null>(null)

  return (
    <section id="history" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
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

        {/* Horizontal Timeline */}
        <div className="mt-16 overflow-x-auto pb-4">
          <div className="flex min-w-max items-center gap-0 px-4">
            {timelineData.map((item, index) => (
              <div key={item.year} className="flex items-center">
                <button
                  onClick={() =>
                    setModal({
                      title: item.title,
                      image: item.image,
                      description: item.description,
                      sponsors: item.sponsors,
                      quote: item.quote,
                    })
                  }
                  className="group flex w-40 flex-col items-center text-center"
                >
                  <div className="animate-float flex h-14 w-14 items-center justify-center rounded-full border-3 border-primary bg-card shadow-md transition-transform group-hover:scale-110">
                    <Image
                      src="/images/cartoon.png"
                      alt="Buddha icon"
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-primary">
                    {item.year}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-foreground">
                    {item.title}
                  </p>
                </button>
                {index < timelineData.length - 1 && (
                  <div className="mx-1 h-0.5 w-12 bg-primary/40" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h3 className="font-serif text-2xl font-semibold text-foreground">
            Location & Surroundings
          </h3>
          <p className="mt-4 text-lg text-muted-foreground">
            Buddha Dordenma is located in Thimphu, overlooking the city from the
            mountains. It is situated at the boundary of Wang and Paro, precisely
            as foretold in the sacred prophecies.
          </p>
          <div className="mt-8 overflow-hidden rounded-xl shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7080.874682882091!2d89.6351033106305!3d27.455640787010683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e1950006ac37c5%3A0x8276dcb89ec38d33!2sBuddha%20Point!5e0!3m2!1sen!2sus!4v1768121692312!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Buddha Dordenma location on Google Maps"
            />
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
            className="animate-fade-in-up max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-xl bg-card p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="float-right text-2xl text-muted-foreground hover:text-secondary"
              aria-label="Close"
            >
              {"\u00d7"}
            </button>
            <h3 className="font-serif text-xl font-bold text-foreground">
              {modal.title}
            </h3>
            {modal.image && (
              <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={modal.image}
                  alt={modal.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 540px"
                />
              </div>
            )}
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {modal.description}
            </p>
            <div className="mt-4 rounded-lg bg-muted p-4">
              <h4 className="text-sm font-bold text-foreground">
                Key Sponsors
              </h4>
              <p className="mt-1 text-sm text-muted-foreground">
                {modal.sponsors}
              </p>
            </div>
            <blockquote className="mt-4 border-l-4 border-primary pl-4 text-base italic text-muted-foreground">
              {modal.quote}
            </blockquote>
          </div>
        </div>
      )}
    </section>
  )
}
