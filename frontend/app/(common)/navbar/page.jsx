"use client";

import { useState } from "react";
import { HOME, Link, LOGIN, Menu, X } from "@/app/routes/page";

export function Navbar({text}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full shadow-sm bg-white fixed top-0 left-0 z-50">
            <nav className="container mx-auto flex items-center justify-between py-4 px-6">
                {/* Logo */}
                <Link href={HOME} className="text-2xl font-bold text-blue-600">
                    MonitorMyAPI
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-6">
                    <Link href="#features" className="hover:text-blue-600 transition">
                        Features
                    </Link>
                    <Link href="#about" className="hover:text-blue-600 transition">
                        About
                    </Link>
                    <Link href="#contact" className="hover:text-blue-600 transition">
                        Contact
                    </Link>
                </div>

                {/* Get Started button */}
                <div className="hidden md:block">
                    <Link href={LOGIN} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        {text}
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)} >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
                    <Link href="#features" className="block hover:text-blue-600" onClick={() => setIsOpen(false)} >
                        Features
                    </Link>
                    <Link href="#about" className="block hover:text-blue-600" onClick={() => setIsOpen(false)} >
                        About
                    </Link>
                    <Link href="#contact" className="block hover:text-blue-600" onClick={() => setIsOpen(false)} >
                        Contact
                    </Link>
                    <Link href={LOGIN} className="block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center" onClick={() => setIsOpen(false)} >
                        {text}
                    </Link>
                </div>
            )}
        </header>
    );
}
