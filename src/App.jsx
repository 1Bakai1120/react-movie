
import FeaturedMovies from './components/FeaturedMovies'
import Header from './components/Header'
import HomeBanner from './components/HomeBanner'
import NewArrival from './components/NewArrival'
import ExclusiveVideos from './components/ExclusiveVideos'
import FeaturedCasts from './components/FeaturedCasts'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <HomeBanner />
      <FeaturedMovies />
      <NewArrival />
      <ExclusiveVideos />
      <FeaturedCasts />
      <Footer />
    </div>
  )
}

export default App