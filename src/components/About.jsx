function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-stone-800 bg-stone-900/70 p-8 shadow-xl shadow-black/20">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">Our Story</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Crafted with passion, inspired by heritage.
          </h2>
          <p className="mt-6 text-lg leading-8 text-stone-400">
            Abi&apos;s Kitchen began as a neighborhood supper club and grew into a destination for
            memorable gatherings. Every plate balances heartfelt tradition with modern flair.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-stone-800 bg-stone-900/60 p-6">
            <h3 className="text-xl font-semibold text-white">Chef Abi</h3>
            <p className="mt-3 text-sm leading-7 text-stone-400">
              A classically trained chef with a love for seasonal produce, comforting textures, and
              bold storytelling through food.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-stone-800 bg-stone-900/60 p-6">
            <h3 className="text-xl font-semibold text-white">Why Guests Return</h3>
            <p className="mt-3 text-sm leading-7 text-stone-400">
              Impeccable hospitality, intimate ambience, and a menu designed to delight every palate.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-stone-800 bg-stone-900/60 p-6 sm:col-span-2">
            <p className="text-sm leading-7 text-stone-400">
              From candlelit dinners to family celebrations, Abi&apos;s Kitchen creates moments that feel
              both indulgent and deeply personal.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
