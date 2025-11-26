import { useState } from "react";
import { Link } from "react-router-dom";
import { IoMenu } from "react-icons/io5";

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <div
        className={`
          fixed bottom-0 left-0 w-full md:hidden z-50
          bg-stone-400/30 backdrop-blur-md rounded-t-3xl text-white 
          transition-transform duration-500 ease-in-out
          ${isSidebarOpen ? "translate-y-0" : "translate-y-full"}
        `}
      >
        <div className="w-full py-10 px-6 flex flex-col gap-18 text-center text-sm font-semibold">
          <Link to="/" className="border-b border-white p-2 rounded-full shadow-white/30 shadow-lg">
            Home
          </Link>

          <Link to="/" className="border-b border-white p-2 rounded-full shadow-white/30 shadow-lg">
            About
          </Link>

          <Link to="/" className="border-b border-white p-2 rounded-full shadow-white/30 shadow-lg">
            Contact Us
          </Link>

          <Link to="/" className="border-b border-white p-2 rounded-full shadow-white/30 shadow-lg">
            Services
          </Link>
        </div>
      </div>

      {/* TOGGLE BUTTON FOR DEMO */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed bottom-5 right-5 bg-white text-black px-5 py-2 rounded-full shadow-xl md:hidden z-60"
      >
        {isSidebarOpen ? "X" : <IoMenu className="text-xl"/>}
      </button>
    </>
  );
};

export default Sidebar;
