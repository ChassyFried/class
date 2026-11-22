import './conversion.css'
import { useState, useEffect } from "react";

export default function Conversion({ amount, fromCurrency, toCurrency }) {
    const [rate, setRate] = useState(null);
    const [convertedAmount, setConvertedAmount] = useState(null);
    const [conversionTime, setConversionTime] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchRate() {
            try {
                setError("");

                const response = await fetch(
                    `https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`
                );

                if (!response.ok) {
                    throw new Error("Could not fetch exchange rate");
                }

                const data = await response.json();

                const exchangeRate = data.rates[toCurrency];
                const result = Number(amount) * exchangeRate;

                setRate(exchangeRate);
                setConvertedAmount(result);
                setConversionTime(new Date().toLocaleString());

            } catch (error) {
                setError(error.message);
            }
        }

        if (amount && fromCurrency && toCurrency) {
            if (fromCurrency === toCurrency) {
                alert("Please select two different currencies");
                return;
            } else {
                fetchRate();
            }
        }

    }, [amount, fromCurrency, toCurrency]);

    if (error) {
        return <p>{error}</p>;
    }

    if (convertedAmount === null) {
        return <p>Loading conversion...</p>;
    }

    return (
        <div className="conversion">

            <h3>
                {Number(amount).toLocaleString()} {fromCurrency}
                {" = "}
                {convertedAmount.toFixed(2)} {toCurrency}
            </h3>

            <p>
                Exchange rate: 1 {fromCurrency} = {rate} {toCurrency}
            </p>

            <p>
                Converted at: {conversionTime}
            </p>
        </div>
    );
}