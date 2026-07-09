import React, { useState } from "react";
import CounterApp from "./components/CounterApp";
import UserDataFetching from "./components/UserDataFetching";
import CustomHook from "./components/CustomHook";
import StudentCard from "./components/StudentCard";
import QuoteGenerator from "./components/QuoteGenerator";

function App() {
  const [activeComponent, setActiveComponent] = useState("counter");

  return (
    <div className="min-h-screen bg-white">
      <div className="flex h-20 items-center justify-center gap-6">
        <button
          className="flex h-12 w-55 items-center justify-center rounded-2xl bg-amber-500 px-6 text-white shadow-lg cursor-pointer"
          onClick={() => setActiveComponent("counter")}
        >
          Counter App
        </button>

        <button
          className="flex h-12 w-55 items-center justify-center rounded-2xl bg-amber-500 px-6 text-white shadow-lg cursor-pointer"
          onClick={() => setActiveComponent("user")}
        >
          User Data Fetching
        </button>

        <button
          className="flex h-12 w-55 items-center justify-center rounded-2xl bg-amber-500 px-6 text-white shadow-lg cursor-pointer"
          onClick={() => setActiveComponent("hook")}
        >
          Custom Hook
        </button>

        <button
          className="flex h-12 w-55 items-center justify-center rounded-2xl bg-amber-500 px-6 text-white shadow-lg cursor-pointer"
          onClick={() => setActiveComponent("student")}
        >
          Student Card
        </button>

        <button
          className="flex h-12 w-55 items-center justify-center rounded-2xl bg-amber-500 px-6 text-white shadow-lg cursor-pointer"
          onClick={() => setActiveComponent("QuoteGenerator")}
        >
          Quote Generator
        </button>
      </div>

      <div className="flex justify-center px-4 text-center">
        <div className="w-full max-w-4xl">
          {activeComponent === "counter" && <CounterApp />}

          {activeComponent === "user" && <UserDataFetching />}

          {activeComponent === "hook" && <CustomHook />}

          {activeComponent === "student" && <StudentCard />}

          {activeComponent === "QuoteGenerator" && <QuoteGenerator />}
        </div>
      </div>
    </div>
  );
}

export default App;
