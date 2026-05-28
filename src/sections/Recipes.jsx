import Card from '../components/Card'

function Recipes() {

  const data = [
    {
      title: 'Coffee Recipes',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
    },

    {
      title: 'Sweet Desserts',
      image:
        'https://images.unsplash.com/photo-1488477181946-6428a0291777',
    },

    {
      title: 'Cozy Breakfast',
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    },
  ]

  return (
    <section
      id="recipes"
      className="py-24 px-6 md:px-16 bg-[#FDF1F4]"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl mb-14">
          Recipes
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {data.map((item, index) => (
            <Card key={index} {...item} />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Recipes