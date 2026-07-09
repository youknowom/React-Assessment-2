import React, { useState } from "react";

function CounterApp() {
  const [count, setCount] = useState(0);

  const Increment = () => {
    setCount(count + 1);
  };

  const Decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const Reset = () => {
    setCount(0);
  };

  return (
    <div className="flex  flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Counter App</h1>

      <h2 className="text-5xl font-semibold">{count}</h2>

      <div className="flex gap-6">
        <button
          onClick={Increment}
          className="rounded-lg bg-green-600 px-6 py-3 text-white shadow-lg hover:bg-green-700 cursor-pointer"
        >
          Increment
        </button>

        <button
          onClick={Decrement}
          className="rounded-lg bg-red-600 px-6 py-3 text-white shadow-lg hover:bg-red-700 cursor-pointer"
        >
          Decrement
        </button>

        <button
          onClick={Reset}
          className="rounded-lg bg-amber-500 px-6 py-3 text-white shadow-lg hover:bg-amber-600 cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterApp;
