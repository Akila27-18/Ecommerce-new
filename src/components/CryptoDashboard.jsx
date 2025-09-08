import React from "react";
import { useCurrency } from "../context/CurrencyContext";
import useFetch from "../hooks/useFetch";

export default function CryptoDashboard() {
  const { currency } = useCurrency();
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&ids=bitcoin,ethereum,dogecoin`;
  const { data, error } = useFetch(url, 10000); // refresh every 10s

  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
      {data.map((coin) => (
        <div
          key={coin.id}
          className="rounded-2xl shadow p-4 text-center bg-white"
        >
          <img
            src={coin.image}
            alt={coin.name}
            className="w-12 h-12 mx-auto mb-2"
          />
          <h2 className="text-xl font-bold">{coin.name}</h2>
          <p className="text-gray-600">{coin.symbol.toUpperCase()}</p>
          <p className="text-2xl mt-2 font-semibold">
            {coin.current_price} {currency.toUpperCase()}
          </p>
          <p
            className={`mt-1 font-medium ${
              coin.price_change_percentage_24h >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {coin.price_change_percentage_24h.toFixed(2)}% (24h)
          </p>
        </div>
      ))}
    </div>
  );
}
