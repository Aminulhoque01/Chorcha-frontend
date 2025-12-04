 


"use client";
import Image from "next/image";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import logo from "../../../assets/logo/chorcha.png"


export default function Navbar() {


  const [open, setOpen] = useState(false);
  const categories = [
    "Phones","Outfit","Laptop","Furniture",
    "Smart Gadgets","DIY","Kitchen","Smart TV",
    "Medicine","Baby Products"
  ];

     const moreItems = ["Pet Items", "Tools", "Sports", "Accessories"];

  return (
    <header className="w-full border-b bg-white">
      {/* TOP BAR */}
      <div className="w-full bg-black py-3">
        <div className="container mx-auto flex items-center justify-between px-4">
          
          {/* LOGO */}
          <div className="img">
            <Image src={logo} alt="" className="text-white text-2xl font-bold"/>
          </div>

          {/* SEARCH */}
          <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2 w-1/2">
            <FiSearch className="text-gray-600" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              className="ml-2 w-full outline-none text-sm"
            />
          </div>

          {/* CART + LOGIN */}
          <div className="flex items-center gap-4">

            {/* CART */}
            <div className="bg-gray-800 text-white flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer">
              <HiOutlineShoppingCart size={20} />
              <div className="flex flex-col leading-none">
                <span className="text-xs">CART</span>
                <span className="text-[10px] text-gray-400">2 items</span>
              </div>
              <span className="ml-2 font-bold">৳ 549</span>
            </div>

            {/* LOGIN BUTTON */}
            <button className="bg-white border border-gray-300 text-black px-4 py-1 rounded-full hover:bg-gray-100">
              Login
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="md:hidden px-4 py-3">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
          <FiSearch className="text-gray-600" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            className="ml-2 w-full outline-none"
          />
        </div>
      </div>

      {/* CATEGORY MENU */}
      <nav className="w-full bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-6 text-sm overflow-x-auto whitespace-nowrap">

        {categories.map((cat, i) => (
          <button
            key={i}
            className="relative text-gray-800 hover:text-green-600"
          >
            {cat}
            <span className="absolute right-[-10px] top-0 h-full border-r border-gray-200"></span>
          </button>
        ))}

        {/* MORE BUTTON */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1 hover:text-green-600"
          >
            More+
            <IoChevronDown className={`transition ${open ? "rotate-180" : ""}`} />
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute left-0 mt-2 bg-white shadow-lg border rounded-md w-40 z-30">
              <ul className="py-2">
                {moreItems.map((item, i) => (
                  <li
                    key={i}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100 hover:text-green-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

      </div>
    </nav>
    </header>
  );
}
