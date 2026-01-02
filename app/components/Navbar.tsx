"use client";
import { useState,  useEffect } from "react";
import { Cover } from "./ui/cover";

const Navbar = () => {
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuItems = ['Home', 'Portfolio', 'Contact', 'Websites', 'SEO', 'Google Ads'];
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  useEffect(() => {
    const updateTime = () => {
      const brisbaneTime = new Date().toLocaleTimeString("en-AU", {
        timeZone: "Australia/Brisbane",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setTime(brisbaneTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
   <>
    

<div
className={`absolute top-0  left-0 w-full h-1/2  bg-black text-white flex flex-col justify-between items-center transform transition-transform duration-500 ease-in-out ${
  menuOpen ? "translate-y-0 shadow-xl shadow-b shadow-gray-800" : "-translate-y-80 md:-translate-y-full"
}`}
>
    <div className="bg-black w-full md:pt-2">
    <h1 className="w-full mt-16 border-y-2 border-solid  border-white text-white mb-2 md:mb-10 text-center py-4">
      Book your project for Jan, 2025
    </h1> 
    {/* Home Button */}
    <ul className="bg-black grid grid-cols-2 md:grid-cols-6 gap-4 text-center pb-12">

       {menuItems.map((item) => (
        <Cover key={item}>
          <li className="text-2xl font-bold cursor-pointer hover:text-gray-300 hover:scale-105 transition-transform" onMouseEnter={() => setHoveredItem(item)}
          onMouseLeave={() => setHoveredItem(null)}>
            {item}
            {hoveredItem === item && (
               <Cover key={item}>
            <div >
              {/* Replace with actual hover items content */}
              <ul className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center pb-12">
                <li className="hover:text-gray-300">Sub-item 1</li>
                <li className="hover:text-gray-300">Sub-item 2</li>
                <li className="hover:text-gray-300">Sub-item 3</li>
              </ul>
            </div></Cover>
          )}
          </li>
        </Cover>
      ))}
    </ul>

    </div>
</div>
<header className="bg-black flex flex-wrap  justify-between items-center px-2">
    {/* Logo */}
    
    <div className="  relative flex items-center space-x-4 text-white">
      <img src="/img/bi.png" alt="Logo" className="w-20 h-auto" />
      <img src="/img/logo_heading.jpeg" alt="Logo" className="w-20 h-auto" />
      <div className="md:flex hidden items-center space-x-1">
       
        <img
          src="/img/Weather.png"
          alt="Weather"
          className="w-4 h-4"
        />
         <span className="text-sm">{time}</span>
      </div>
    </div>

    {/* Menu */}
    <div className=" relative flex items-center space-x-4">
      <img
        src="/img/image.png"
        alt="Profile"
        className="w-10 h-10 rounded-full"
      />
     <button
        className="flex text-white items-center space-x-1 text-lg font-bold hover:text-gray-400"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5"
          />
        </svg>
      </button>
    </div>
  </header>
</>
   
  );
};

export default Navbar;
