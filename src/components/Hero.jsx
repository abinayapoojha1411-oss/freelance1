function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.22),_transparent_45%),linear-gradient(135deg,_#1c1917,_#0f0a09)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
            Fine Dining • Seasonal Ingredients
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Where comfort food meets elevated culinary artistry.
          </h1>
          <p className="mt-6 text-lg leading-8 text-stone-300">
            Discover a refined dining experience at Abi&apos;s Kitchen, where handcrafted dishes,
            warm hospitality, and signature flavors come together for every occasion.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
            >
              Book a Table
            </a>
            <a
              href="#menu"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-amber-400 hover:text-amber-300"
            >
              View Menu
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-stone-300">
            <div>
              <p className="text-2xl font-semibold text-white">4.9/5</p>
              <p>Rated by local guests</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">24/7</p>
              <p>Private dining support</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl shadow-black/30 backdrop-blur">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
            alt="Elegant restaurant dining experience"
            className="h-[500px] w-full rounded-[1.7rem] object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
