import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Wallpapers from './sections/Wallpapers'
import Decor from './sections/Decor'
import Recipes from './sections/Recipes'
import DigitalProducts from './sections/DigitalProducts'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'


function App() {

  return (

    <div className="overflow-hidden">

    

      <Navbar />

      <Hero />

      <Wallpapers />

      <Decor />

      <Recipes />

      <DigitalProducts />

      <Newsletter />

      <Footer />

    </div>

  )
}

export default App