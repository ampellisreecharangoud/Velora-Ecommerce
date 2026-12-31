import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY } from '../data/site'

function QuantitySelector({ value, onChange, productName }) {
  const buttonStyle =
    'flex size-11 items-center justify-center text-ink transition-colors hover:bg-mist disabled:text-[#b5b5b5] disabled:hover:bg-transparent'

  return (
    <div className="inline-flex items-center border border-field">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label={`Decrease quantity of ${productName}`}
        className={buttonStyle}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <span aria-live="polite" className="w-9 text-center font-semibold tabular-nums">
        <span className="sr-only">Quantity </span>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label={`Increase quantity of ${productName}`}
        className={buttonStyle}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  )
}

export default QuantitySelector
