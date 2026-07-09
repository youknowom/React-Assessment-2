import React, { useState } from "react";
import Quotes from "../data/Quotes";

function QuoteGenerator() {
  const [index, setIndex] = useState(0);

  const randomQuote = () => {
    const randomIndex = Math.floor(Math.random() * Quotes.length);
    setIndex(randomIndex);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="w-100 rounded-2xl bg-gray-800 p-6 shadow-2xl text-white text-center">
        <h3 className="font-semibold text-xl mb-4">{Quotes[index]}</h3>

        <button
          onClick={randomQuote}
          className="bg-amber-400 text-black px-4 py-2 rounded-lg hover:bg-amber-500 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default QuoteGenerator;
