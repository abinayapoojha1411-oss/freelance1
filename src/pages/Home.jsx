import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MenuCard from '../components/MenuCard'
import About from '../components/About'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const menuByCategory = {
  Starters: [
    {
      name: 'Crispy Halloumi',
      description: 'Golden-fried halloumi with citrus glaze and toasted herbs.',
      price: '$14',
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Smoked Tomato Tartlet',
      description: 'Flaky pastry filled with roasted tomato and whipped feta.',
      price: '$13',
      image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80',
    },
  ],
  'Main Course': [
    {
      name: 'Truffle Mushroom Risotto',
      description: 'Creamy arborio rice with wild mushrooms and parmesan crisp.',
      price: '$24',
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Herb-Crusted Lamb',
      description: 'Slow-roasted lamb cutlets with garlic jus and seasonal greens.',
      price: '$31',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    },
  ],
  Desserts: [
    {
      name: 'Honey Pistachio Tart',
      description: 'Silky vanilla cream with caramelized citrus and crushed pistachios.',
      price: '$12',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Dark Chocolate Soufflé',
      description: 'Warm and airy, served with vanilla bean ice cream.',
      price: '$13',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    },
  ],
  Drinks: [
    {
      name: 'Citrus Basil Spritz',
      description: 'Sparkling citrus and basil finished with a rosemary twist.',
      price: '$10',
      image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Smoked Maple Old Fashioned',
      description: 'Subtle sweetness, rich oak, and a polished finish.',
      price: '$14',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    },
  ],
}

const services = [
  { title: 'Dine In', description: 'An intimate setting for date nights, business dinners, and cozy evenings.' },
  { title: 'Online Ordering', description: 'Effortless pickup and delivery for your favorite signature dishes.' },
  { title: 'Catering', description: 'Elegant catering for private events, office gatherings, and celebrations.' },
  { title: 'Party Booking', description: 'Private rooms and tailored menus for birthdays, anniversaries, and milestones.' },
]

const testimonials = [
  {
    name: 'Maya P.',
    rating: '★★★★★',
    review: 'Every detail felt luxurious, from the service to the food presentation. A truly special evening.',
  },
  {
    name: 'Daniel R.',
    rating: '★★★★★',
    review: 'The menu is thoughtful and polished. We booked for a birthday and the experience was flawless.',
  },
  {
    name: 'Sophie L.',
    rating: '★★★★★',
    review: 'Warm atmosphere, exquisite flavors, and a team that made us feel completely at home.',
  },
]

function Home() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Navbar />
      <Hero />
      <About />
      <section id="menu" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">Menu</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Signature dishes crafted for every appetite.</h2>
        </div>
        <div className="space-y-12">
          {Object.entries(menuByCategory).map(([category, items]) => (
            <div key={category}>
              <h3 className="mb-6 text-2xl font-semibold text-amber-300">{category}</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {items.map((item) => (
                  <MenuCard key={item.name} {...item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">Services</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Elevated dining for every kind of gathering.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="rounded-[1.5rem] border border-stone-800 bg-stone-900/70 p-6 shadow-lg shadow-black/20">
              <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-400">{service.description}</p>
            </div>
          ))}
        </div>
      </section>
      <Gallery />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">Testimonials</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">What guests are saying.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-[1.5rem] border border-stone-800 bg-stone-900/70 p-6 shadow-lg shadow-black/20">
              <p className="text-amber-400">{testimonial.rating}</p>
              <p className="mt-4 text-sm leading-7 text-stone-400">“{testimonial.review}”</p>
              <p className="mt-5 font-semibold text-white">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>
      <Contact />
      <Footer />
    </div>
  )
}

export default Home
