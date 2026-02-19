"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"

export function DonationsSection() {
  const [modal, setModal] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get("donorName") as string
    const statueType = formData.get("statueType") as string
    const statueLabels: Record<string, string> = {
      "buddha-12": '12" Buddha Statue - Nu. 45,000 / USD 500',
      "buddha-8": '8" Buddha Statue - Nu. 27,000 / USD 300',
      "buddha-4": '4" Buddha Statue - Nu. 9,000 / USD 100',
    }
    setModal(
      `Thank you, ${name}! Your request for a ${statueLabels[statueType] || statueType} has been received. Please complete the bank transfer to account 652418807.`
    )
    e.currentTarget.reset()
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

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Donation Form */}
          <div className="rounded-xl bg-background p-6 shadow-sm sm:p-8">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-5">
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
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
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
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="statueType"
                    className="mb-1.5 block text-sm font-semibold text-foreground"
                  >
                    Select Statue Type *
                  </label>
                  <select
                    id="statueType"
                    name="statueType"
                    required
                    defaultValue=""
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="" disabled>
                      Choose a statue
                    </option>
                    <option value="buddha-12">
                      {"12\" Buddha Statue - Nu. 45,000 / USD 500"}
                    </option>
                    <option value="buddha-8">
                      {"8\" Buddha Statue - Nu. 27,000 / USD 300"}
                    </option>
                    <option value="buddha-4">
                      {"4\" Buddha Statue - Nu. 9,000 / USD 100"}
                    </option>
                  </select>
                </div>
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
                    rows={4}
                    placeholder="Your dedication..."
                    className="w-full resize-none rounded-md border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="rounded-lg border-l-4 border-primary bg-muted p-4">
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
                  className="w-full rounded-md bg-primary py-3.5 text-base font-bold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Proceed to Donation
                </button>
              </div>
            </form>
          </div>

          {/* Statue Options */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
              Statue Options
            </h3>
            <div className="mt-6 flex flex-col gap-5">
              {[
                {
                  title: '12" Buddha Statue',
                  price: "Nu. 45,000 / USD 500",
                  desc: "Gold-gilded statue for the main meditation hall.",
                },
                {
                  title: '8" Buddha Statue',
                  price: "Nu. 27,000 / USD 300",
                  desc: "Sacred statue placed within the larger Buddha structure.",
                },
                {
                  title: '4" Buddha Statue',
                  price: "Nu. 9,000 / USD 100",
                  desc: "Miniature Buddha statue for the inner shrine.",
                },
              ].map((statue) => (
                <div
                  key={statue.title}
                  className="rounded-xl border-t-4 border-primary bg-background p-6 shadow-sm"
                >
                  <h4 className="font-serif text-lg font-semibold text-secondary">
                    {statue.title}
                  </h4>
                  <p className="mt-1 text-base font-medium text-primary">
                    {statue.price}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {statue.desc}
                  </p>
                </div>
              ))}
            </div>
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
            className="animate-fade-in-up w-full max-w-md rounded-xl bg-card p-6 text-center shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="float-right text-2xl text-muted-foreground hover:text-secondary"
              aria-label="Close"
            >
              {"\u00d7"}
            </button>
            <h3 className="font-serif text-xl font-bold text-secondary">
              Thank You for Your Generosity
            </h3>
            <p className="mt-4 text-base text-muted-foreground">{modal}</p>
            <div className="mt-6">
              <Image
                src="/images/QR.jpeg"
                alt="Donation QR Code"
                width={200}
                height={200}
                className="mx-auto rounded-lg border-2 border-border shadow-md"
              />
              <p className="mt-4 text-base font-semibold italic text-primary">
                May your donation bring blessings, peace, and spiritual merit to
                you and your loved ones.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
