"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X} from "lucide-react";
// import Button from "./Button";
import {useRouter} from "next/navigation";

export default function Navbar() {
    const router=useRouter();
    const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl    mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link
         href="/"
         className="text-2xl font-bold bg-linear-to-br from-indigo-600 via-purple-600 to-blue-500 bg-clip-text text-transparent"
        >
        SkillBridge
          </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-indigo-600 transition">
            Home
          </Link>
          <Link href="/projects" className="hover:text-indigo-600 transition">
            Projects
          </Link>
          <Link href="/about" className="hover:text-indigo-600 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-indigo-600 transition">
            Contact
          </Link>
          <Link href="/login">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
            Login
          </button>
          </Link>
        </div>
       

        {/* Mobile button */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden  border-t">
          <div className="flex flex-col items-center gap-4 py-4">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/projects" onClick={() => setOpen(false)}>Projects</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
            <Link href="/login">
           {/* <Button onClick={()=>router.push("/login")}>Login</Button> */} 
           login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}