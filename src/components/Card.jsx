function Card({ image, title }) {
  return (
    <div className="group bg-white rounded-[35px] overflow-hidden shadow-md hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">

      <div className="overflow-hidden">

        <img
          src={image}
          alt=""
          className="h-80 w-full object-cover group-hover:scale-110 transition duration-700"
        />

      </div>

      <div className="p-7">

        <h3 className="text-2xl font-semibold">
          {title}
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Cozy lifestyle inspiration,
          Pinterest aesthetics,
          dreamy visuals and soft living vibes.
        </p>

      </div>

    </div>
  )
}

export default Card