"use client"

import { useState } from "react"
import { Flame, HandHeart, Send } from "lucide-react"

interface RitualModalData {
  title: string
  message: string
  blessing: string
}

export function RitualsSection() {
  const [modal, setModal] = useState<RitualModalData | null>(null)

  const lightButterLamp = () => {
    setModal({
      title: "You have lit a butter lamp",
      message:
        "May this light dispel darkness and bring peace to all beings.",
      blessing: "May your offering bring spiritual merit and peace.",
    })
  }

  const offerKhadar = () => {
    setModal({
      title: "You have offered a Khadar",
      message:
        "Your white scarf symbolizes purity and respect. May it bring blessings.",
      blessing: "May your offering bring spiritual merit and peace.",
    })
  }

  const sendPrayer = () => {
    setModal({
      title: "Your prayer has been sent",
      message:
        "The monastic community will include your prayers in their daily meditations.",
      blessing: "May your offering bring spiritual merit and peace.",
    })
  }

  return (
    <section className="bg-muted px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Participate in Sacred Rituals
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Butter Lamp */}
          <div className="group rounded-xl border-t-4 border-accent bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <Flame className="mx-auto h-12 w-12 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-secondary">
              Light a Butter Lamp
            </h3>
            <p className="mt-3 text-base text-muted-foreground">
              Offer a virtual butter lamp and send your prayers to the Buddha
              Dordenma
            </p>
            <button
              onClick={lightButterLamp}
              className="mt-6 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Light a Lamp
            </button>
          </div>

          {/* Khadar */}
          <div className="group rounded-xl border-t-4 border-accent bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
            <HandHeart className="mx-auto h-12 w-12 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-secondary">
              Offer a Khadar
            </h3>
            <p className="mt-3 text-base text-muted-foreground">
              Present a digital white scarf (khadar) as a symbol of respect and
              blessing
            </p>
            <button
              onClick={offerKhadar}
              className="mt-6 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Offer Khadar
            </button>
          </div>

          {/* Prayer */}
          <div className="group rounded-xl border-t-4 border-accent bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:col-span-2 lg:col-span-1">
            <Send className="mx-auto h-12 w-12 text-primary" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-secondary">
              Send a Prayer
            </h3>
            <p className="mt-3 text-base text-muted-foreground">
              Share your prayers and wishes with the monastic community
            </p>
            <button
              onClick={sendPrayer}
              className="mt-6 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Send Prayer
            </button>
          </div>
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
            className="animate-fade-in-up relative w-full max-w-md rounded-xl bg-card p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 text-2xl text-muted-foreground hover:text-secondary"
              aria-label="Close"
            >
              {"\u00d7"}
            </button>
            <h3 className="font-serif text-xl font-bold text-secondary">
              {modal.title}
            </h3>
            <p className="mt-4 text-base text-muted-foreground">
              {modal.message}
            </p>
            <p className="mt-4 text-base font-semibold italic text-primary">
              {modal.blessing}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
