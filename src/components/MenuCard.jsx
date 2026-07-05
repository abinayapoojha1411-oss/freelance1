function MenuCard({ image, name, description, price }) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-stone-800 bg-stone-900/70 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-amber-500/40">
      <img src={image} alt={name} className="h-48 w-full object-cover transition duration-300 group-hover:scale-105" />
      <div className="p-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="text-xl font-semibold text-white">{name}</h3>
          <span className="text-lg font-semibold text-amber-400">{price}</span>
        </div>
        <p className="text-sm leading-7 text-stone-400">{description}</p>
      </div>
    </article>
  )
}

export default MenuCard
