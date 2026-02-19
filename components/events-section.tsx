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
      "Celebrating the anniversary of the Grand Inauguration of the Buddha Dordenma statue.",
  },
]

export function EventsSection() {
  const [filter, setFilter] = useState("all")

  const filteredEvents =
    filter === "all" ? events : events.filter((e) => e.category === filter)

  const handleRSVP = (eventName: string) => {
    alert(
      `Thank you for your interest in ${eventName}!\n\nYour RSVP has been recorded. You will receive a confirmation email shortly.\n\nMay you have a blessed experience at this sacred event.`
    )
  }

  const handleLivestream = () => {
    alert(
      `Livestream for this event will be available during the event time.\n\nPlease check back on the event date to join the livestream.`
    )
  }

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
            { key: "all", label: "All" },
            { key: "annual", label: "Annual Ceremonies" },
            { key: "special", label: "Special Events" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full border-2 px-5 py-2.5 text-sm font-semibold transition-all ${
                filter === f.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Event Cards */}
        <div className="mt-10 flex flex-col gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.title}
              className="flex flex-col overflow-hidden rounded-xl bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row"
            >
              <div className="flex flex-row items-center gap-2 bg-primary px-6 py-4 text-center text-primary-foreground sm:w-32 sm:flex-col sm:justify-center sm:gap-1 sm:py-6">
                <span className="text-2xl font-bold sm:text-3xl">
                  {event.day}
                </span>
                <span className="text-sm font-semibold uppercase tracking-wider">
                  {event.month}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground sm:text-xl">
                  {event.title}
                </h3>
                <p className="mt-2 text-base text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => handleRSVP(event.title)}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    RSVP
                  </button>
                  <button
                    onClick={handleLivestream}
                    className="rounded-md bg-secondary px-4 py-2 text-sm font-semibold uppercase tracking-wider text-secondary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    Livestream
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
