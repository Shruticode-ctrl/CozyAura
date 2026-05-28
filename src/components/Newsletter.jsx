function Newsletter() {
  return (
    <section className="py-28 px-6 md:px-16 bg-[#FFF8F0]">

      <div className="max-w-5xl mx-auto text-center bg-white rounded-[50px] p-10 md:p-20 shadow-2xl">

        <p className="uppercase tracking-[7px] text-sm text-gray-500 mb-5">

          CozyAura Journal

        </p>

        <h2 className="text-4xl md:text-6xl mb-8 leading-tight">

          Join The
          <span className="italic text-[#D8AEBB] font-light">
            {' '}Cozy Community
          </span>

        </h2>

        <p className="text-gray-600 mb-12 max-w-2xl mx-auto leading-8">

          Weekly cozy inspiration,
          aesthetic wallpapers,
          dreamy ideas and soft lifestyle vibes.

        </p>

        <div className="flex flex-col md:flex-row gap-5">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-7 py-5 rounded-full border border-gray-200 outline-none"
          />

          <button className="bg-[#3E342F] text-white px-10 py-5 rounded-full hover:scale-105 transition-all duration-500">

            Subscribe

          </button>

        </div>

      </div>

    </section>
  )
}

export default Newsletter