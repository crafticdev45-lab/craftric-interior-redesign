import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import KitchenAccessories from './pages/KitchenAccessories'
import KitchenAppliances from './pages/KitchenAppliances'
import WardrobeAccessories from './pages/WardrobeAccessories'
import KitchenSink from './pages/KitchenSink'
import HomeAndOfficeFurnitures from './pages/HomeAndOfficeFurnitures'
import LockingSystem from './pages/LockingSystem'
import Fabrication from './pages/Fabrication'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/kitchen-accessories" element={<KitchenAccessories />} />
        <Route path="/kitchen-appliances" element={<KitchenAppliances />} />
        <Route path="/wardrobe-accessories" element={<WardrobeAccessories />} />
        <Route path="/kitchen-sink" element={<KitchenSink />} />
        <Route path="/home-office-furniture" element={<HomeAndOfficeFurnitures />} />
        <Route path="/locking-system" element={<LockingSystem />} />
        <Route path="/fabrication" element={<Fabrication />} />
      </Routes>
    </Layout>
  )
}

export default App
