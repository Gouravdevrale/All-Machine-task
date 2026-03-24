import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-teal-700 md:bg-teal-500 flex justify-between items-center py-2 px-8 md:px-16">
      <h1 className="font-extrabold text-white uppercase">Tailwind Todo</h1>
      <button className="bg-blue-500 py-2 px-4 text-white text-sm font-semibold rounded-md hover:bg-blue-600 duration-200 duration-200">
        Change Theme
      </button>
    </nav>
  );
};

export default Navbar;
