function Navbar() {

  return (

    <header className="fixed top-0 left-0 w-full z-50 bg-[#7C7672]/70 backdrop-blur-xl border-b border-white/10 shadow-lg">

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-6 flex justify-between items-center">

        {/* LOGO */}
        <div>

          <h1 className="text-3xl md:text-4xl font-semibold tracking-[2px] text-white">

            Cozy

            <span className="italic text-[#F4D7DF] font-light ml-1">

              Aura

            </span>

          </h1>

          <p className="text-[10px] tracking-[5px] uppercase text-[#F2E7EA] mt-1">

            Soft Living Studio

          </p>

        </div>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-4">

          <a
            href="#wallpapers"
            className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500"
          >
            Wallpapers
          </a>

          <a
            href="#decor"
            className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500"
          >
            Decor
          </a>

          <a
            href="#recipes"
            className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500"
          >
            Recipes
          </a>

          <a
            href="#digital"
            className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500"
          >
            Digital
          </a>

        </nav>

      </div>

    </header>

  )
}

export default Navbar