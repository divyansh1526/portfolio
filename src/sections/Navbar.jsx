import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ onLinkClick }) {
  return (
    <ul className="nav-ul flex flex-col sm:flex-row gap-4">
      <li className="nav-li cursor-pointer">
        <a className="nav-link" href="#home" onClick={onLinkClick}>
          Home
        </a>
      </li>
      <li className="nav-li cursor-pointer">
        <a className="nav-link" href="#about" onClick={onLinkClick}>
          About
        </a>
      </li>
      <li className="nav-li cursor-pointer">
        <a className="nav-link" href="#project" onClick={onLinkClick}>
          Work
        </a>
      </li>
      <li className="nav-li cursor-pointer">
        <a className="nav-link" href="#contact" onClick={onLinkClick}>
          Contact
        </a>
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 z-20 w-full py-2 backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space ">
        <div className="flex items-center justify-between sm:py-0">
          <a
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
            href="#"
          >
            Divyansh
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="my-2 h-6"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="flex min-h-screen px-3 py-5 backdrop-blur-2xl bg-slate-900/60 fixed right-0 overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: isOpen ? "500px" : "0px" }}
          transition={{ duration: 0.75, ease: "easeInOut" }}
        >
          <nav className="pb-2">
            <Navigation onLinkClick={() => setIsOpen(false)} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
