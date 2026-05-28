import Card from '../components/Card'

function DigitalProducts() {

  const data = [
    {
      title: 'Canva Templates',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    },

    {
      title: 'Digital Journals',
      image:
        'https://images.unsplash.com/photo-1517842645767-c639042777db',
    },

    {
      title: 'Aesthetic Planners',
      image:
        'https://images.unsplash.com/photo-1455390582262-044cdead277a',
    },
  ]

  return (
    <section
      id="digital"
      className="py-24 px-6 md:px-16 bg-[#FFF8F0]"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl mb-14">
          Digital Products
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

export default DigitalProducts