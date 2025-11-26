import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full py-4 px-6 flex justify-between items-center bg-black/30 backdrop-blur-md fixed top-0 z-99 shadow-none">
      <h1 className="text-xl font-bold tracking-widest bg-white/80 px-2 py-1 md:px-4 md:py-2 rounded-full">WEKO</h1>

      <div className="md:w-[370px] lg:w-[450px] xl:w-[600px] md:flex gap-6 text-sm font-semibold justify-between hidden md:text-md lg:text-lg bg-white/80 px-8 py-2.5 rounded-full">
        <Link to="/"
          className="relative group">
          Home
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-500 group-hover:w-full"></span>
        </Link>

        <Link to="/about"
          className="relative group">
          About
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-500 group-hover:w-full"></span>
        </Link>

        <Link to="/contact"
          className="relative group">
          Contact Us
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-500 group-hover:w-full"></span>
        </Link>

        <Link to="/services"
          className="relative group">
          Services
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-500 group-hover:w-full"></span>
        </Link>
      </div>

    </nav>
  );
}
