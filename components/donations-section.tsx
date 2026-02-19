"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"

const statueOptions = [
  {
    value: "buddha-12",
    label: '12" Buddha Statue',
    price: "Nu. 45,000 / USD 500",
    desc: "Gold-gilded statue for the main meditation hall.",
  },
  {
    value: "buddha-8",
    label: '8" Buddha Statue',
    price: "Nu. 27,000 / USD 300",
    desc: "Sacred statue placed within the larger Buddha structure.",
  },
  {
    value: "buddha-4",
    label: '4" Buddha Statue',
    price: "Nu. 9,000 / USD 100",
    desc: "Miniature Buddha statue for the inner shrine.",
  },
]

export function DonationsSection() {
  const [modal, setModal] = useState<string | null>(null)
  const [selectedStatue, setSelectedStatue] = useState("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get("donorName") as string
    const statueType = formData.get("statueType") as string
    const found = statueOptions.find((s) => s.value === statueType)
    setModal(
      `Thank you, ${name}! Your request for a ${found ? `${found.label} - ${found.price}` : statueType} has been received. Please complete the bank transfer to account 652418807.`
    )
    e.currentTarget.reset()
    setSelectedStatue("")
  }

  return (
    <section id="donations" className="bg-card px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Statue Donations
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          Support the preservation and completion of this sacred site by
          sponsoring a Buddha statue. Your contribution creates lasting spiritual
          merit.
        </p>

        {/* Statue option cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {statueOptions.map((statue) => (
            <button
              key={statue.value}
              type="button"
              onClick={() => setSelectedStatue(statue.value)}
              className={`rounded-xl border-2 p-6 text-left transition-all duration-200 ${
                selectedStatue === statue.value
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border bg-background hover:border-primary/40"
              }`}
            >
              <p className="font-serif text-lg font-semibold text-foreground">
                {statue.label}
              </p>
              <p className="mt-1 text-base font-medium text-primary">
                {statue.price}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {statue.desc}
              </p>
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="mx-auto mt-10 max-w-2xl">
          <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="donorName"
                      className="mb-1.5 block text-sm font-semibold text-foreground"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="donorName"
                      name="donorName"
                      placeholder="Your Name"
                      required
                      className="w-full rounded-lg border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="donorEmail"
                      className="mb-1.5 block text-sm font-semibold text-foreground"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="donorEmail"
                      name="donorEmail"
                      placeholder="your@email.com"
                      required
                      className="w-full rounded-lg border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {/* Hidden select synced with card selection */}
                <input type="hidden" name="statueType" value={selectedStatue} />

                {!selectedStatue && (
                  <p className="text-sm text-muted-foreground">
                    Please select a statue option above.
                  </p>
                )}

                <div>
                  <label
                    htmlFor="donationMessage"
                    className="mb-1.5 block text-sm font-semibold text-foreground"
                  >
                    Prayer or Dedication (Optional)
                  </label>
                  <textarea
                    id="donationMessage"
                    name="donationMessage"
                    rows={3}
                    placeholder="Your dedication..."
                    className="w-full resize-none rounded-lg border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Bank Transfer Details
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Account Number: 652418807
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Please use your name as reference during transfer.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={!selectedStatue}
                  className="w-full rounded-lg bg-primary py-3.5 text-base font-bold text-primary-foreground transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Proceed to Donation
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="animate-fade-in-up relative w-full max-w-md rounded-xl bg-card p-6 shadow-2xl sm:p-8"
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
              Thank You for Your Generosity
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {modal}
            </p>
            <div className="mt-6 flex justify-center">
              <Image
                src="/images/QR.jpeg"
                alt="Donation QR Code"
                width={180}
                height={180}
                className="rounded-lg border border-border shadow-sm"
              />
            </div>
            <p className="mt-4 text-center text-base italic text-primary">
              May your donation bring blessings, peace, and spiritual merit to
              you and your loved ones.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
