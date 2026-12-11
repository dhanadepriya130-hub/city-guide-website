import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/Home'
import VacationSpot from './component/VacationSpot'
import TopOffer from './component/TopOffer'
import Barcelona from './component/Barcelona'
import EatSection from './component/EatSection'
import BestofBarcelona from './component/BestofBarcelona'
import PopularSection from './component/PopularSection'
import FinderApp from './component/FinderApp'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Home/>
    <VacationSpot/>
    <TopOffer/>
    <Barcelona/>
    <EatSection/>
    <BestofBarcelona/>
    <PopularSection/>
    <FinderApp/>
    <Footer/>
      
    </>
  )
}

export default App
