import { useState } from 'react'
import './App.css'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/usecurrencyinfo'

function App() {
  const [amount, setAmount] = useState(0)
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const currencyInfo = useCurrencyInfo(from)
  const currencyOptions = Object.keys(currencyInfo)

  const convert = () => {
    setConvertedAmount(amount * (currencyInfo[to] || 0))
  }

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  return (
    <main
      className="flex min-h-screen items-center justify-center bg-slate-700 p-6"
    >
      <div className="relative w-full max-w-2xl rounded-xl border-2 border-white/70 bg-slate-600/45 p-8 shadow-xl backdrop-blur-sm">
        <InputBox
          label="From"
          amount={amount}
          onAmountChange={setAmount}
          currencyOptions={currencyOptions.length ? currencyOptions : [from]}
          selectCurrency={from}
          onCurrencyChange={(currency) => setFrom(currency)}
        />

        <div className="relative z-10 -my-3 flex justify-center">
          <button
            type="button"
            onClick={swap}
            className="rounded-lg bg-blue-600 px-7 py-4 text-2xl font-medium text-white"
          >
            swap
          </button>
        </div>
        <InputBox
          label="To"
          amount={convertedAmount}
          amountDisable
          currencyOptions={currencyOptions.length ? currencyOptions : [to]}
          selectCurrency={to}
          onCurrencyChange={(currency) => setTo(currency)}
        />
        <button
          type="button"
          onClick={convert}
          className="mt-6 w-full rounded-xl bg-blue-600 py-5 text-2xl text-white"
        >
          Convert {from.toUpperCase()} to {to.toUpperCase()}  
        </button>
      </div>
    </main>
  )
}

export default App
