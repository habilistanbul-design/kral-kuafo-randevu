import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Onboarding from './pages/Onboarding'
import Register from './pages/Register'
import Home from './pages/Home'
import Booking from './pages/Booking'
import Appointments from './pages/Appointments'
import Profile from './pages/Profile'
import QRScanner from './pages/QRScanner'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/kayit" element={<Register />} />
        <Route path="/qr" element={<QRScanner />} />
        <Route element={<Layout />}>
          <Route path="/ana-sayfa" element={<Home />} />
          <Route path="/randevu-al" element={<Booking />} />
          <Route path="/randevular" element={<Appointments />} />
          <Route path="/profil" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
