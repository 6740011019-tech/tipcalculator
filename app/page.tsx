"use client";
import { useState } from "react";

export default function Home() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(0);
  const [tipTotal, setTipTotal] = useState(0);
  const [billTotal, setBillTotal] = useState(0);

  const calculateTip = () => {
    const billAmount = Number(bill) || 0;
    const tip = (billAmount * tipPercent) / 100;

    setTipTotal(tip);
    setBillTotal(billAmount + tip);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm w-[650px]">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">
          Tip Calculator
        </h1>

        <div className="flex gap-8">
          {/* LEFT */}
          <div className="flex-1">
            <label className="block text-sm text-gray-500 mb-2">
              Bill Amount
            </label>
            <input
              type="number"
              placeholder="0"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-gray-300 mb-6"
            />

            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setTipPercent(5)}
                className={`flex-1 py-3 rounded-lg border text-sm font-medium
                  ${
                    tipPercent === 5
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
              >
                5%
              </button>

              <button
                onClick={() => setTipPercent(0)}
                className="flex-1 py-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                Reset
              </button>
            </div>

            <button
              onClick={calculateTip}
              className="w-full py-3 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
            >
              Calculate
            </button>
           </div>

           <div className="flex-1 border border-gray-200 rounded-xl p-6 flex flex-col justify-center space-y-12">
              <div className="flex justify-between text-gray-700">
                <span>Tip Total</span>
                <span className="font-semibold">{tipTotal}</span>
              </div>

              <div className="flex justify-between text-gray-900 text-lg">
                <span>Bill Total</span>
                <span className="font-bold">{billTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
