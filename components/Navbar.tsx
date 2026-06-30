"use client";

import { useState } from "react";
import Image from "next/image";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-[#3A3127]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        {/* Logo */}
        <a href="#home">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={60}
            height={60}
          />
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-white font-medium">
          <li><a href="#home" className="hover:text-[#C9A063]">Home</a></li>
          <li><a href="#services" className="hover:text-[#C9A063]">Services</a></li>
          <li><a href="#portfolio" className="hover:text-[#C9A063]">Portfolio</a></li>
          <li><a href="#contact" className="hover:text-[#C9A063]">Contact</a></li>
        </ul>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden md:block bg-[#C9A063] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#D8B67A] whitespace-nowrap"
        >
          Get Started
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX size={30} /> : <HiMenu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#111111] border-t border-[#3A3127]">
          <ul className="flex flex-col items-center py-6 gap-6 text-white">

            <li>
              <a href="#home" onClick={() => setOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#services" onClick={() => setOpen(false)}>
                Services
              </a>
            </li>

            <li>
              <a href="#portfolio" onClick={() => setOpen(false)}>
                Portfolio
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-[#C9A063] text-black px-5 py-2 rounded-lg font-semibold"
              >
                Get Started
              </a>
            </li>

          </ul>
        </div>
      )}
    </nav>
  );
}