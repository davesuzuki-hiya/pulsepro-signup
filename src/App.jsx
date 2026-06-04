import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { SignupProvider } from './context/SignupContext.jsx'
import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import Pricing from './pages/Pricing.jsx'
import Account from './pages/signup/Account.jsx'
import YourInfo from './pages/signup/YourInfo.jsx'
import Business from './pages/signup/Business.jsx'
import Plan from './pages/signup/Plan.jsx'
import Welcome from './pages/signup/Welcome.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <SignupProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/signup" element={<Account />} />
        <Route path="/signup/your-info" element={<YourInfo />} />
        <Route path="/signup/business" element={<Business />} />
        <Route path="/signup/plan" element={<Plan />} />
        <Route path="/signup/welcome" element={<Welcome />} />
      </Routes>
    </SignupProvider>
  )
}
