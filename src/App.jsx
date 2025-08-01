import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import ContactHeader from './components/ContactHeader.jsx'
import ContactForm from './components/ContactForm.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
 <>
 <Navbar/>
 <ContactHeader/>
 <ContactForm/>
 </>
  )
}

export default App
