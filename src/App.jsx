import React from "react";
import "./App.css";
import Modals from "./components/Modals";
import { useState } from "react";

const App = () => {
  const [showModels, setShowModels] = useState(false);
  return (
    <div className="text-center pt-10">
      <h1 className="text-4xl font-bold text-white">Popup Modal</h1>
      <button
        className="text-sm px-5 py-2 bg-purple-800 text-white mt-8 rounded-lg font-semibold cursor-pointer"
        onClick={() => setShowModels(true)}
      >
        Get the eBook
      </button>

      {showModels && <Modals onClose={() => setShowModels(false)} />}
    </div>
  );
};

export default App;
