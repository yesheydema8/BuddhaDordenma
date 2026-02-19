"use client"

import { useState } from "react"

const events = [
  {
    category: "annual",
    day: "TBD",
    month: "Annual",
    title: "Grand Annual Prayer Ceremony",
    description:
      "A seven-day great prayer ceremony for the kingdom and the teachings, led by His Holiness the Je Khen Rinpoche and the Zhung Dratshang.",
  },
  {
    category: "annual",
    day: "TBD",
    month: "Annual",
    title: "Ten-Day Tshogkhor and Tshe-wang",
    description:
      "A ten-day offering of Tsogkhor and Tshe-wang ceremonies for long life and the accumulation of merit.",
  },
  {
    category: "special",
    day: "25",
    month: "Sep",
    title: "Inauguration Anniversary Celebration",
    description:
      "Celebrating the anniversary of the Grand Inauguration of the Buddha Dordenma statue, held on September 25, 2015.",
  },
]

export function EventsSection() {
  const [filter, setFilter] = useState("all")

  const filteredEvents =
    filter === "all" ? events : events.filter((e) => e.category === filter)

  return (
    <section id="events" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Upcoming Events and Ceremonies
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-muted-foreground">
          Join the Monastic Body and devotees for sacred ceremonies and
          auspicious events held at Kuensel Phodrang.
        </p>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[
            { key: "all", label: "All Events" },
            { key: "annual", label: "Annual Ceremonies" },
            { key: "special", label: "Special Events" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                filter === f.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card text-foreground border border-border hover:border-primary/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Event Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <div
              key={event.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              {/* Date banner */}
              <div className="flex items-center gap-3 bg-secondary px-5 py-4">
                <span className="font-serif text-2xl font-bold text-primary">
                  {event.day}
                </span>
                <span className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/80">
                  {event.month}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {event.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-4">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-muted-foreground">
                    {event.category === "annual"
                      ? "Annual Ceremony"
                      : "Special Event"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
