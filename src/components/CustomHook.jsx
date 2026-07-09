import React from "react";
import useWindowWidth from "../hooks/WindowWidth";

function CustomHook() {
  const width = useWindowWidth();

  return (
    <div className="mt-8 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-sky-700 bg-orange-500 p-6 text-white shadow-lg">
        <h2 className="text-xl font-semibold">Custom Hook: useWindowWidth</h2>
        <p className="mt-2">Current window width: {width}px</p>
      </div>
    </div>
  );
}

export default CustomHook;
