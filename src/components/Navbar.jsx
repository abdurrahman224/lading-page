
import { useState } from "react";
 import { FiMenu, FiX } from "react-icons/fi";
import Button from "./ui/Button";
import { ArrowRight } from "lucide-react";

const menus = [
  { title: "Home", link: "#home" },
  { title: "Problem & Solution", link: "#problem-solution" },
  { title: "Features", link: "#features" },
  { title: "Pricing", link: "#pricing" },
    { title: "FAQ", link: "#faq" },
  { title: "Testimonials", link: "#testimonials" },

  { title: "Contact Us", link: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full  z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center md:py-1">
          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-black"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>

          {/* Logo */}
 <a id = "#" className="">
            <img
              className="w-22 h-22 sm:w-full sm:h-full object-contain"
              src="./image/Test_logo.png"
              alt="Test Logo"
            />
          </a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-6 text-black">
            {menus.map((menu) => (
              <li key={menu.title}>
                <a
                  href={menu.link}
                  className="font-semibold text-[#00003D] text-base hover:text-blue-600 transition-colors duration-300"
                >
                  {menu.title}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <Button>
              Download App <ArrowRight />
            </Button>
          </div>
        </div>

        {/* Mobile Sidebar */}
<div
  className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-[9999] 
    transform transition-transform duration-300 overflow-y-auto ${
      isOpen ? "translate-x-0" : "-translate-x-full"
    }`}
>
  <button
    className="absolute top-4 right-4 text-black"
    onClick={() => setIsOpen(false)}
    aria-label="Close menu"
  >
    <FiX size={28} />
  </button>

  <ul className="flex flex-col p-6 gap-4 mt-16">
    {menus.map((menu) => (
      <li key={menu.title}>
        <a
          href={menu.link}
          className="font-semibold text-[#00003D] text-base hover:text-blue-600 transition-colors duration-300"
          onClick={() => setIsOpen(false)}
        >
          {menu.title}
        </a>
      </li>
    ))}

    <li className="mt-4">
      <Button className="w-full" onClick={() => setIsOpen(false)}>
        Download App
      </Button>
    </li>
  </ul>
</div>


        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 backdrop-blur-sm bg-black/20 z-[9990]"
            onClick={() => setIsOpen(false)}
          ></div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
