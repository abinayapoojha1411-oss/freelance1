function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1fr_0.9fr_0.9fr] lg:px-8">
        <div>
          <h3 className="text-xl font-semibold tracking-[0.3em] text-amber-100">ABI'S KITCHEN</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-400">
            A premium dining experience built for intimate evenings, celebrations, and memorable taste.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Quick Links</h4>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li><a href="#home" className="transition hover:text-amber-300">Home</a></li>
            <li><a href="#about" className="transition hover:text-amber-300">About</a></li>
            <li><a href="#menu" className="transition hover:text-amber-300">Menu</a></li>
            <li><a href="#contact" className="transition hover:text-amber-300">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Follow Along</h4>
          <div className="mt-4 flex gap-4">
            <a href="https://instagram.com" className="rounded-full border border-stone-700 p-3 text-stone-300 transition hover:border-amber-400 hover:text-amber-300">IG</a>
            <a href="https://facebook.com" className="rounded-full border border-stone-700 p-3 text-stone-300 transition hover:border-amber-400 hover:text-amber-300">FB</a>
            <a href="https://x.com" className="rounded-full border border-stone-700 p-3 text-stone-300 transition hover:border-amber-400 hover:text-amber-300">X</a>
          </div>
          <p className="mt-6 text-sm text-stone-400">hello@abiskitchen.com</p>
          <p className="text-sm text-stone-400">+1 (555) 014-7823</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
