import './swap.css'

export default function Swap({ fromCurrency, toCurrency, setFromCurrency, setToCurrency }) {

    function handleSwap() {
        setFromCurrency(toCurrency)
        setToCurrency(fromCurrency)
    }

    return (
        <button className="swap" onClick={handleSwap}>
            ⇄
        </button>
    )
}