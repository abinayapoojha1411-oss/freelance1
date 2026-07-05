function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-stone-800 bg-stone-900/70 p-8 shadow-xl shadow-black/20">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">Visit Us</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Reserve your next experience.</h2>
          <p className="mt-6 text-lg leading-8 text-stone-400">
            Join us for intimate dinners, private celebrations, and exceptional hospitality.
          </p>
          <div className="mt-8 space-y-4 text-sm text-stone-300">
            <p>📍 88 Harvest Avenue, Downtown</p>
            <p>📞 +1 (555) 014-7823</p>
            <p>✉️ hello@abiskitchen.com</p>
          </div>
          <div className="mt-8 rounded-[1.25rem] border border-stone-800 p-4">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Opening Hours</p>
            <p className="text-sm text-stone-400">Mon–Thu: 5pm–10pm</p>
            <p className="text-sm text-stone-400">Fri–Sun: 4pm–11pm</p>
          </div>
        </div>
        <div className="rounded-[2rem] border border-stone-800 bg-stone-900/70 p-8 shadow-xl shadow-black/20">
          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-stone-300">
                <span className="mb-2 block">Name</span>
                <input className="w-full rounded-xl border border-stone-700 bg-stone-950/70 px-4 py-3 outline-none ring-0 transition focus:border-amber-400" placeholder="Alex Carter" />
              </label>
              <label className="block text-sm text-stone-300">
                <span className="mb-2 block">Email</span>
                <input className="w-full rounded-xl border border-stone-700 bg-stone-950/70 px-4 py-3 outline-none transition focus:border-amber-400" placeholder="alex@email.com" />
              </label>
            </div>
            <label className="block text-sm text-stone-300">
              <span className="mb-2 block">Phone</span>
              <input className="w-full rounded-xl border border-stone-700 bg-stone-950/70 px-4 py-3 outline-none transition focus:border-amber-400" placeholder="+1 (555) 123-4567" />
            </label>
            <label className="block text-sm text-stone-300">
              <span className="mb-2 block">Message</span>
              <textarea className="min-h-32 w-full rounded-xl border border-stone-700 bg-stone-950/70 px-4 py-3 outline-none transition focus:border-amber-400" placeholder="Tell us about your occasion..." />
            </label>
            <button className="rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
      <div className="mt-10 overflow-hidden rounded-[2rem] border border-stone-800 bg-stone-900/70 p-2">
        <iframe
          title="Abi's Kitchen location"
          src="https://www.google.com/maps?q=88+Harvest+Ave,+Downtown&z=15&output=embed"
          className="h-72 w-full rounded-[1.25rem] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen=""
        />
        <p className="mt-3 text-center text-sm text-stone-400">
          Can&apos;t view the map? Open it directly in{' '}
          <a href="https://maps.google.com/?q=88+Harvest+Ave,+Downtown" className="font-semibold text-amber-300 hover:text-amber-200">
            Google Maps
          </a>
          .
        </p>
      </div>
    </section>
  )
}

export default Contact
