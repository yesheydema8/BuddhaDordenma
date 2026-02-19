export function WelcomeSection() {
  return (
    <section className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl text-balance">
          Welcome to Buddha Dordenma
        </h2>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
          The Buddha Dordenma statue stands as a monumental symbol of compassion
          and spiritual awakening in the heart of Bhutan. Conceived with the
          noble aspiration to preserve the Buddha{"'"}s teachings and bring peace
          to the kingdom, this 169-foot gilded bronze statue represents the
          culmination of faith, devotion, and international cooperation.
        </p>
      </div>
    </section>
  )
}
