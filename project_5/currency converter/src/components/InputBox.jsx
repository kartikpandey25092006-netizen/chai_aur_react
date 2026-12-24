import { useId } from 'react'

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = 'usd',
  amountDisable = false,
  currencyDisable = false,
  className = '',
}) {
  const amountInputId = useId()
  return (
    <div
      className={`flex items-center justify-between rounded-xl bg-white/75 px-8 py-7 text-left shadow-sm backdrop-blur-sm ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <label
          htmlFor={amountInputId}
          className="mb-4 text-lg text-gray-400"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          value={amount ?? ''}
          disabled={amountDisable}
          onChange={(event) =>
            onAmountChange&&onAmountChange(Number(event.target.value))
          }
          placeholder="amount"
          className="w-full border-none bg-transparent text-2xl text-gray-700 outline-none disabled:cursor-not-allowed"
        />
      </div>
      <div className="ml-4 flex flex-col items-end">
        <span className="mb-4 text-lg text-gray-400">Currency Type</span>

         
        <select
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(event) => onCurrencyChange?.(event.target.value)}
          className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xl capitalize text-gray-700 outline-none disabled:cursor-not-allowed"
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default InputBox;
