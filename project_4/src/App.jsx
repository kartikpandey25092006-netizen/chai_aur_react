import { useCallback, useRef, useState } from 'react'
import './App.css'

function generatePassword(length, numbersAllowed, charactersAllowed) {
  let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  if (numbersAllowed) characters += '0123456789'
  if (charactersAllowed) characters += '!@#$%^&*()_+'

  let generatedPassword = ''
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length)
    generatedPassword += characters[randomIndex]
  }
  return generatedPassword
}

function App() {
  const [length, setLength] = useState(8)
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [charactersAllowed, setCharactersAllowed] = useState(false)
  const [password, setPassword] = useState(() => generatePassword(8, false, false))
  const [copyStatus, setCopyStatus] = useState('idle')
  const passwordref = useRef(null)

  const passwordGenerator = useCallback(() => {
    setPassword(generatePassword(length, numbersAllowed, charactersAllowed))
    setCopyStatus('idle')
  }, [length, numbersAllowed, charactersAllowed])

  const updateLength = (event) => {
    const nextLength = Number(event.target.value)
    setLength(nextLength)
    setPassword(generatePassword(nextLength, numbersAllowed, charactersAllowed))
    setCopyStatus('idle')
  }

  const updateNumbersAllowed = (event) => {
    const nextValue = event.target.checked
    setNumbersAllowed(nextValue)
    setPassword(generatePassword(length, nextValue, charactersAllowed))
    setCopyStatus('idle')
  }

  const updateCharactersAllowed = (event) => {
    const nextValue = event.target.checked
    setCharactersAllowed(nextValue)
    setPassword(generatePassword(length, numbersAllowed, nextValue))
    setCopyStatus('idle')
  }

  const copyPasswordtoclipboard = useCallback(async () => {
    passwordref.current?.select()
    passwordref.current?.setSelectionRange(0, 100) // For mobile devices
  }, [password])  

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold">Password Generator</h1>
        <div className="mb-4 flex gap-2">
          <input
            className="min-w-0 flex-1 rounded border p-2"
            type="text"
            value={password}
            readOnly
            placeholder="Generated Password"
            ref={passwordref} 
          />    
          <button
            className="rounded bg-gray-700 px-3 text-white disabled:opacity-50"
            type="button"
            onClick={copyPasswordtoclipboard}
            disabled={!password}
          >
            {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'failed' ? 'Failed' : 'Copy'}
          </button>
        </div>
        <label className="mb-4 block">
          Length: {length}
          <input
            className="block w-full"
            type="range"
            min="4"
            max="100"
            value={length}
            onChange={updateLength}
          />
        </label>
        <label className="mb-2 block">
          <input
            type="checkbox"
            checked={numbersAllowed}
            onChange={updateNumbersAllowed}
          /> Include numbers
        </label>
        <label className="mb-4 block">
          <input
            type="checkbox"
            checked={charactersAllowed}
            onChange={updateCharactersAllowed}
          /> Include special characters
        </label>
        <button
          className="w-full rounded bg-blue-600 p-2 text-white"
          type="button"
          onClick={passwordGenerator}
        >
          Generate Password
        </button>
      </div>
    </main>
  )
}

export default App
