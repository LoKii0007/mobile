import React, { useState } from "react";
import Menu from "../components/Drawer/Menu";

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      onClick={() => setIsOpen(false)}
      className="w-screen h-screen bg-white flex items-center justify-center z-10 overflow-hidden"
    >
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-full z-20"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
      >
        Open Menu
      </button>
      {isOpen && <Menu setIsOpen={setIsOpen} />}
    </div>
  );
};

export default Home;
