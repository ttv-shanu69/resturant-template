"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 z-50 bg-black/70 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* LOGO */}
        <Link href="/" className="text-3xl font-black text-orange-400">
          Restaurant<span className="text-white">Temp.</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center space-x-8 text-white font-medium">
          <Link href="/" className="hover:text-orange-400 transition">
            Home
          </Link>
          <Link href="/" className="hover:text-orange-400 transition">
            Menu
          </Link>
          <Link href="/" className="hover:text-orange-400 transition">
            About
          </Link>
          <Link href="/" className="hover:text-orange-400 transition">
            Gallery
          </Link>
          <Link href="/" className="hover:text-orange-400 transition">
            Contact
          </Link>
        </div>

        {/* DESKTOP CTA */}
        <div className="hidden md:block">
          <Link
            href="/"
            className="px-7 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-semibold transition"
          >
            Reservation
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur-lg px-6 py-8 text-white space-y-6">
          <Link onClick={() => setOpen(false)} href="/" className="block">
            Home
          </Link>
          <Link onClick={() => setOpen(false)} href="/" className="block">
            Menu
          </Link>
          <Link onClick={() => setOpen(false)} href="/" className="block">
            About
          </Link>
          <Link onClick={() => setOpen(false)} href="/" className="block">
            Gallery
          </Link>
          <Link onClick={() => setOpen(false)} href="/" className="block">
            Contact
          </Link>

          <Link
            onClick={() => setOpen(false)}
            href="/"
            className="block text-center bg-orange-500 py-3 rounded-full font-semibold"
          >
            Reservation
          </Link>
        </div>
      )}
    </header>
  );
}

export default NavBar;