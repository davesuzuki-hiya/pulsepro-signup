import { createContext, useContext, useEffect, useState } from 'react'

const SignupContext = createContext(null)

const PLANS = {
  good: { id: 'good', name: 'Solo', price: 19, blurb: 'For independents getting organized.' },
  better: { id: 'better', name: 'Studio', price: 49, blurb: 'For small teams running on rhythm.' },
  best: { id: 'best', name: 'Scale', price: 99, blurb: 'For busy practices that never miss.' },
}

const DEFAULT = {
  // account
  email: '', workspace: '', fullName: '', password: '',
  // your info
  jobTitle: '', businessPhone: '',
  // business
  businessName: '', industry: '', employees: '', country: '', address: '', city: '', region: '', postal: '',
  // plan
  plan: 'better', billing: 'monthly',
  // payment
  cardName: '', cardNumber: '', cardExpiry: '', cardCvc: '',
}

export function SignupProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('pulsepro_signup')
      return saved ? { ...DEFAULT, ...JSON.parse(saved) } : DEFAULT
    } catch { return DEFAULT }
  })

  useEffect(() => {
    try { localStorage.setItem('pulsepro_signup', JSON.stringify(data)) } catch {}
  }, [data])

  const update = (patch) => setData((d) => ({ ...d, ...patch }))
  const reset = () => { setData(DEFAULT); try { localStorage.removeItem('pulsepro_signup') } catch {} }

  return (
    <SignupContext.Provider value={{ data, update, reset, plans: PLANS }}>
      {children}
    </SignupContext.Provider>
  )
}

export function useSignup() {
  const ctx = useContext(SignupContext)
  if (!ctx) throw new Error('useSignup must be used within SignupProvider')
  return ctx
}

export { PLANS }
