import Card from '../components/Card'

function Wallpapers() {

  const data = [
    {
      title: 'Cozy Wallpapers',
      image:
        'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2',
    },

    {
      title: 'Soft Aesthetic',
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    },

    {
      title: 'Pinterest Mood',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
    },
  ]

  return (
    <section
      id="wallpapers"
      className="py-24 px-6 md:px-16 bg-[#FFF8F0]"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl mb-14">
          Wallpapers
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

export default Wallpapers