"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, UserCircle } from "lucide-react";
import { Button } from "./button";
import { navLinks } from "@/config/nav-links";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Ref for detecting clicks outside
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleDropdownToggle = (title: string) => {
    setActiveDropdown((prev) => (prev === title ? null : title));
  };

  // Close menu or dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 left-0 right-0 w-full border-b border-gray-100 bg-white z-50">
      {/* Top Bar */}
      <nav className="flex justify-between items-center px-6 py-4">
        {/* Menu Button */}
        <button onClick={toggleMenu} className="cursor-pointer">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Center Logo */}
        <Link href="/" className="flex justify-center items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kayanest_Logo.svg"
            alt="KayaNest logo"
            width={150}
            height="auto"
            className="object-contain"
          />
        </Link>

        {/* User + Button */}
        <div className="flex items-center space-x-4">
          <UserCircle className="cursor-pointer" />
          <Link href="/login" className="font-semibold hover:underline">
            Login
          </Link>
          <Button size="sm" variant="outline" className="cursor-pointer">
            List your house
          </Button>
        </div>
      </nav>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 w-full bg-white shadow-md border-t border-gray-100 py-4 z-40"
        >
          <ul className="space-y-2 px-6">
            {navLinks.map((link) => (
              <li key={link.title}>
                {link.sublinks ? (
                  <div>
                    {/* Dropdown toggle */}
                    <button
                      onClick={() => handleDropdownToggle(link.title)}
                      className="w-full flex justify-between items-center text-gray-800 font-medium py-2 hover:text-black transition"
                    >
                      {link.title}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          activeDropdown === link.title ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Sublinks */}
                    {activeDropdown === link.title && (
                      <ul className="pl-4 space-y-1 mt-1">
                        {link.sublinks.map((sublink) => (
                          <li key={sublink.title}>
                            <Link
                              href={sublink.href}
                              className="block text-gray-600 hover:text-black py-1 transition"
                              onClick={() => setMenuOpen(false)}
                            >
                              {sublink.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href || "#"}
                    className="block text-gray-800 font-medium py-2 hover:text-black transition"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
