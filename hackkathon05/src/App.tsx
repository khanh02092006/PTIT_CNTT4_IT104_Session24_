import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hackkathon05 from './components/Hackkathon05'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hackkathon05 />
    </>
  )
}

export default App
