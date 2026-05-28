import Card from '../components/Card'

function Motivation() {

  const data = [
    {
      title: 'Soft Life Quotes',
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    },

    {
      title: 'Daily Motivation',
      image:
        'https://images.unsplash.com/photo-1511988617509-a57c8a288659',
    },

    {
      title: 'Positive Energy',
      image:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    },
  ]

  return (
    <section className="py-24 px-6 md:px-16 bg-[#F8F5F2]">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl mb-14">
          Motivation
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

export default Motivation