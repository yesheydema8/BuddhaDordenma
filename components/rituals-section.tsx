"use client"

import { useState } from "react"

interface RitualModalData {
  title: string
  message: string
  blessing: string
}

const rituals = [
  {
    title: "Light a Butter Lamp",
    description:
      "Offer a virtual butter lamp to the Buddha Dordenma. May this light dispel darkness and illuminate the path of all sentient beings.",
    action: "Light a Lamp",
    accent: "bg-primary",
    modalData: {
      title: "You have lit a butter lamp",
      message:
        "May this light dispel darkness and bring peace to all beings.",
      blessing: "May your offering bring spiritual merit and peace.",
    },
  },
  {
    title: "Offer a Khadar",
    description:
      "Present a digital white scarf (khadar) as a symbol of purity and respect. This traditional Bhutanese offering carries your blessings forward.",
    action: "Offer Khadar",
    accent: "bg-accent",
    modalData: {
      title: "You have offered a Khadar",
      message:
        "Your white scarf symbolizes purity and respect. May it bring blessings.",
      blessing: "May your offering bring spiritual merit and peace.",
    },
  },
  {
    title: "Send a Prayer",
    description:
      "Share your prayers and wishes with the monastic community at Kuensel Phodrang. They will be included in the daily meditations.",
    action: "Send Prayer",
    accent: "bg-secondary",
    modalData: {
      title: "Your prayer has been sent",
      message:
        "The monastic community will include your prayers in their daily meditations.",
      blessing: "May your offering bring spiritual merit and peace.",
    },
  },
]

export function RitualsSection() {
  const [modal, setModal] = useState<RitualModalData | null>(null)

  return (
    <section id="rituals" className="bg-muted px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Participate in Sacred Rituals
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          Experience the sacred traditions of Kuensel Phodrang. Each offering
          creates spiritual merit and connects you to the living heritage of the
          Buddha Dordenma.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rituals.map((ritual) => (
            <div
              key={ritual.title}
              className="group flex flex-col overflow-hidden rounded-xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className={`h-1.5 w-full ${ritual.accent}`} />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {ritual.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                  {ritual.description}
                </p>
                <button
                  onClick={() => setModal(ritual.modalData)}
                  className="mt-6 self-start rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-md"
                >
                  {ritual.action}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ritual Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="animate-fade-in-up relative w-full max-w-md rounded-xl bg-card p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close"
            >
              {"\u00d7"}
            </button>
            <div className="mb-4 h-1 w-12 rounded-full bg-primary" />
            <h3 className="font-serif text-xl font-bold text-foreground">
              {modal.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {modal.message}
            </p>
            <p className="mt-4 border-l-4 border-primary pl-4 text-base italic text-primary">
              {modal.blessing}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
