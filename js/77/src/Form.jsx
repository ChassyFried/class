import './form.css'
import Conversion from './Conversion';
import Swap from './Swap.jsx'

import { useState, useEffect } from "react";

export default function Form({ showConversion, setShowConversion }) {
    const [currencies, setCurrencies] = useState({});
    const [amount, setAmount] = useState('1'); const [fromCurrency, setFromCurrency] = useState("");
    const [toCurrency, setToCurrency] = useState("");
    useEffect(() => {
        async function fetchCurrencies() {
            try {
                const response = await fetch(
                    'https://api.frankfurter.dev/v1/currencies'
                );

                const data = await response.json();
                setCurrencies(data);
            } catch (error) {
                console.error("Error fetching currencies:", error);
            }
        }

        fetchCurrencies();
    }, []);

    const handleConvert = () => {
        setShowConversion(true);
    };

    return (
        <>
            <div className="form">
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <div className="currency-selectors">

                    <select
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}
                    >
                        <option value="" disabled hidden>
                            From</option>

                        {Object.entries(currencies).map(([code, name]) => (
                            <option key={code} value={code}>
                                {code} - {name}
                            </option>
                        ))}
                    </select>
                    <Swap
                        fromCurrency={fromCurrency}
                        toCurrency={toCurrency}
                        setFromCurrency={setFromCurrency}
                        setToCurrency={setToCurrency}
                    />                    <select
                        value={toCurrency}
                        onChange={(e) => setToCurrency(e.target.value)}
                    >
                        <option value="" disabled hidden>
                            To</option>

                        {Object.entries(currencies).map(([code, name]) => (
                            <option key={code} value={code}>
                                {code} - {name}
                            </option>
                        ))}
                    </select>

                </div>
                <button onClick={handleConvert}>
                    Convert
                </button>
                {showConversion && (
                    <Conversion
                        amount={amount}
                        fromCurrency={fromCurrency}
                        toCurrency={toCurrency}
                    />
                )}

            </div>
        </>
    );
}