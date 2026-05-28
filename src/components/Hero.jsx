import { motion } from 'framer-motion'

function Hero() {

  return (

    <section className="relative min-h-screen overflow-hidden flex items-center pt-32 md:pt-40">

      {/* VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-110"
      >

        <source src="/videos/cozy.mp4" type="video/mp4" />

      </video>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* GLOWS */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-20"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="uppercase tracking-[8px] text-sm text-[#F8EEF1] mb-6">

            cozy lifestyle & aesthetics

          </p>

          <h1 className="text-5xl md:text-7xl leading-[1.1] font-semibold text-[#FFFDFB] drop-shadow-2xl">

            Curate Your

            <br />

            <span className="italic text-[#F4D7DF] font-light">

              Soft & Cozy

            </span>

            <br />

            World

          </h1>

          <p className="mt-8 text-lg text-[#F1E8EB] max-w-xl leading-8">

            Daily inspiration,
            dreamy wallpapers,
            cozy decor,
            aesthetic recipes,
            and soft lifestyle digital products.

          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5 mt-10">

            <button className="bg-white text-black px-8 py-4 rounded-full hover:scale-105 transition-all duration-500 shadow-2xl">

              Explore Moodboards

            </button>

            <button className="bg-white/10 backdrop-blur-lg border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-500">

              Pinterest Vibes

            </button>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative hidden md:block"
        >

          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2"
            alt=""
            className="rounded-[40px] shadow-2xl h-[580px] w-full object-cover"
          />

          {/* CARD 1 */}
          <div className="absolute -left-10 top-12 bg-white/80 backdrop-blur-xl p-5 rounded-3xl shadow-2xl rotate-[-6deg] w-56">

            <p className="text-sm text-gray-500">

              Quote of the day ☁️

            </p>

            <h3 className="mt-2 font-semibold text-gray-800">

              Romanticize your life.

            </h3>

          </div>

          {/* CARD 2 */}
          <div className="absolute -right-8 bottom-10 bg-[#F8E7ED]/90 backdrop-blur-xl p-5 rounded-3xl shadow-2xl rotate-[6deg] w-60">

            <p className="text-sm text-gray-600">

              Cozy inspiration ✨

            </p>

            <h3 className="mt-2 font-semibold text-gray-800">

              Soft girl Pinterest energy

            </h3>

          </div>

        </motion.div>

      </div>

    </section>

  )
}

export default Hero