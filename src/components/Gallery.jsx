const galleryImages = [
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=700&q=80',
]

function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">Gallery</p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">A feast for the eyes.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {galleryImages.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Featured dining experience ${index + 1}`}
            className="h-72 w-full rounded-[1.25rem] object-cover transition duration-300 hover:scale-[1.02]"
          />
        ))}
      </div>
    </section>
  )
}

export default Gallery
