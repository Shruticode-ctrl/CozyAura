function Categories() {
  const items = [
    'Motivation',
    'Wallpapers',
    'Cozy Decor',
    'Recipes',
    'Digital Products'
  ]

  return (
    <section className="py-16 px-6 md:px-16">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#FFF8F0] rounded-3xl py-8 text-center shadow-sm hover:shadow-lg transition"
          >
            <h3 className="font-semibold">{item}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Categories