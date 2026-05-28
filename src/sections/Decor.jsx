import Card from '../components/Card'

function Decor() {

  const data = [
    {
      title: 'Cozy Bedroom',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
    },

    {
      title: 'Warm Interiors',
      image:
        'https://images.unsplash.com/photo-1484154218962-a197022b5858',
    },

    {
      title: 'Minimal Decor',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
    },
  ]

  return (
    <section
      id="decor"
      className="py-24 px-6 md:px-16 bg-[#F8F5F2]"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl mb-14">
          Decor Inspiration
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

export default Decor