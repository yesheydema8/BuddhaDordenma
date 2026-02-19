const stats = [
  { value: "169 ft", label: "Height of Buddha Statue" },
  { value: "125,000", label: "Golden Buddha Statues Inside" },
  { value: "2015", label: "Year of Completion" },
  { value: "1000+", label: "Daily Visitors" },
]

export function StatsSection() {
  return (
    <section className="bg-secondary px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group rounded-xl border border-secondary-foreground/10 bg-secondary-foreground/5 p-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:p-8"
          >
            <p className="font-serif text-3xl font-bold text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-secondary-foreground/80 sm:text-base">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
