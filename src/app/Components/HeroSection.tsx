import React from 'react'

function HeroSection() {
  return (
    <div className="font-[Inter] text-gray-800">

      {/* HERO */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
          <span className="uppercase tracking-[4px] text-orange-400 mb-4 text-sm">
            Fine Dining Experience
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Crafted Flavors <br /> Served with Passion
          </h1>

          <p className="mt-6 max-w-xl text-gray-200 text-lg">
            Discover a place where taste, comfort, and elegance come together.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full text-white font-semibold transition">
              Reserve a Table
            </button>
            <button className="border border-white/50 px-8 py-4 rounded-full text-white hover:bg-white hover:text-black transition">
              Explore Menu
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-28 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <img
          src="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
          className="rounded-2xl shadow-2xl"
        />

        <div>
          <span className="text-orange-500 uppercase tracking-widest text-sm">
            Our Story
          </span>
          <h2 className="text-4xl font-bold mt-4 mb-6">
            A Modern Restaurant With Traditional Taste
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8">
            We blend fresh ingredients, skilled chefs, and a welcoming
            atmosphere to create unforgettable dining experiences for every
            guest.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-5 bg-gray-100 rounded-xl">
              🥗 <strong>Fresh Ingredients</strong>
            </div>
            <div className="p-5 bg-gray-100 rounded-xl">
              👨‍🍳 <strong>Expert Chefs</strong>
            </div>
            <div className="p-5 bg-gray-100 rounded-xl">
              🍽️ <strong>Premium Quality</strong>
            </div>
            <div className="p-5 bg-gray-100 rounded-xl">
              🕯️ <strong>Elegant Ambience</strong>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section className="bg-[#fafafa] py-28 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-orange-500 uppercase tracking-widest text-sm">
            Signature Dishes
          </span>
          <h2 className="text-4xl font-bold mt-4">
            Chef’s Special Selection
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {["Grilled Steak", "Italian Pasta", "Classic Burger"].map(
            (dish, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                  className="h-64 w-full object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="p-7 text-left">
                  <h3 className="text-xl font-semibold">{dish}</h3>
                  <p className="text-gray-500 text-sm mt-2">
                    Carefully prepared with premium ingredients.
                  </p>
                  <p className="mt-4 text-orange-500 font-bold">$18 – $28</p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          Why Guests Love Us
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            "Top Rated Dining",
            "Fast & Friendly Service",
            "Premium Ingredients",
            "Prime Location",
          ].map((item, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-2xl shadow hover:-translate-y-2 transition"
            >
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION */}
      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0)",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-xl mx-auto bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Reserve Your Table
          </h2>

          <form className="grid gap-4">
            <input className="border p-4 rounded-lg" placeholder="Full Name" />
            <input className="border p-4 rounded-lg" placeholder="Phone" />
            <div className="grid grid-cols-2 gap-4">
              <input type="date" className="border p-4 rounded-lg" />
              <input type="time" className="border p-4 rounded-lg" />
            </div>
            <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-full font-semibold transition">
              Confirm Reservation
            </button>
          </form>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-28 px-6 bg-[#fafafa] text-center">
        <h2 className="text-4xl font-bold mb-10">Customer Reviews</h2>

        <p className="max-w-3xl mx-auto text-gray-600 italic text-lg">
          “One of the best dining experiences we’ve ever had. The food, the
          service, and the ambiance were simply perfect.”
        </p>

        <p className="mt-6 font-semibold">— Sarah Khan ⭐⭐⭐⭐⭐</p>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-16 text-center">
        <h3 className="text-2xl font-bold mb-2">Restaurant Name</h3>
        <p className="text-gray-400 mb-4">
          Open Daily · 12 PM – 11 PM
        </p>
        <p className="text-gray-400">
          Faisalabad · +92 300 0000000
        </p>
      </footer>
    </div>
  )
}

export default HeroSection