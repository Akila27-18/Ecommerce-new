import React from "react";
import { CurrencyProvider } from "./context/CurrencyContext";
import CurrencySwitcher from "./components/CurrencySwitcher";
import CryptoDashboard from "./components/CryptoDashboard";

export default function App() {
  return (
    <CurrencyProvider>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center">
        <h1 className="text-3xl font-bold p-4">💰 Crypto Price Tracker</h1>
        <CurrencySwitcher />
        <CryptoDashboard />
      </div>
    </CurrencyProvider>
  );
}
