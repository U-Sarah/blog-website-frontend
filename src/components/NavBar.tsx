import { LuMenu } from "react-icons/lu";
import { IoCloseSharp } from "react-icons/io5";
import { useState } from "react";

const NavItems = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Blogs",
    link: "/blogs",
  },
  {
    name: "Contact",
    link: "/contact",
  },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="w-full  shadow-md sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto  py-3 px-4  lg:px-8 flex justify-between ">
        {/* logo */}
        <div className="flex items-center gap-2">
          <p className="bg-purple-300 px-2  rounded-md text-xl font-bold">B</p>
          <p className="text-2xl font-bold text-blue-950">BlogSpace</p>
        </div>

        {/* desktop navigation */}
        <div className="hidden md:flex space-x-4">
          {NavItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="text-gray-700 hover:text-purple-600 text-lg"
            >
              {item.name}
            </a>
          ))}
        </div>
        {/* Mobile Menu button */}
        <div className="md:hidden ">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <IoCloseSharp className="w-6 h-6" />
            ) : (
              <LuMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
      {/* mobile navigation */}
      {isOpen && (
        <div className="md:hidden absolute">
          <div>
            {NavItems.map((item, index) => (
              <a key={index} href={item.link} className="block px-2 py-1">
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
