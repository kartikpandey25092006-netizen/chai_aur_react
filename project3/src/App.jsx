

import { useState } from 'react'
import Card10 from './Card10'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="text-black rounded bg-green-500 text-3xl font-bold underline">
        Tailwind
      </h1>

      {/* NFT Card below the heading */}
      <Card10 channel="tailwind" />
      <Card10 channel="react"   />
    </>
  )
}

export default App
