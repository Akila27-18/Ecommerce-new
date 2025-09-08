import React from "react";
import { useCurrency } from "../context/CurrencyContext";

export default function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="p-2">
      <label className="mr-2">Currency:</label>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="border px-2 py-1 rounded"
      >
        <option value="usd">USD</option>
        <option value="inr">INR</option>
        <option value="gbp">GBP</option>
      </select>
    </div>
  );
}
