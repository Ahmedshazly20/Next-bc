
'use client';
import Image  from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="w-full  dark:bg-gray-900">
      {/* Nav */}
      <nav className=" top-0 left-0 w-full h-20 grid place-items-center z-50 transition-all bg-[#003347]">
        <div className="container mx-auto flex justify-between items-center h-full px-6">
          {/* LOGO */}
          <Link href="/" className="w-12">
            <Image src="https://tailwindflex.com/images/logo.svg" alt="nav logo" className="object-cover object-center"     width={320} height={320} />
          </Link>

          {/* NAV LINKS (Desktop) */}
          <ul className="hidden lg:flex gap-16 text-white">
            <li><Link href="/" className="hover:text-[#ff7b02] transition-colors">Home</Link ></li>
            <li><Link href="/products" className="hover:text-[#ff7b02] transition-colors">Products</Link ></li>
            <li><Link href="#" className="hover:text-[#ff7b02] transition-colors">Services</Link ></li>
            <li><Link href="#" className="hover:text-[#ff7b02] transition-colors">Resources</Link ></li>
            <li><Link href="#" className="hover:text-[#ff7b02] transition-colors">Contact</Link ></li>
          </ul>

          {/* SOCIAL LINKS (Desktop) */}
          <ul className="hidden lg:flex gap-4">
            <li>
              <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 grid place-items-center text-[#003347] bg-gradient-to-b from-[#e5a55d] to-[#ff7b02] rounded-lg hover:shadow-lg">
                <i className="uil uil-instagram"></i>
              </Link>
            </li>
            <li>
              <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 grid place-items-center text-[#003347] bg-gradient-to-b from-[#e5a55d] to-[#ff7b02] rounded-lg hover:shadow-lg">
                <i className="uil uil-twitter"></i>
              </Link>
            </li>
            <li>
              <Link href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 grid place-items-center text-[#003347] bg-gradient-to-b from-[#e5a55d] to-[#ff7b02] rounded-lg hover:shadow-lg">
                <i className="uil uil-youtube"></i>
              </Link>
            </li>
          </ul>

          {/* TOGGLE BUTTONS (Mobile) */}
          <button className="block lg:hidden text-3xl text-white" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? (
              <i className="uil uil-multiply"></i>
            ) : (
              <i className="uil uil-bars"></i>
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE NAV LINKS */}
      <ul
        className={`absolute top-[4rem] right-0 text-white flex-col lg:hidden w-48 shadow-lg transition-all duration-300 ${
          isMobileMenuOpen ? 'flex' : 'hidden'
        }`}
      >
        <li className="h-20 shadow-[-3rem_3rem_3rem_rgba(0,0,0,0.7)] bg-[#003347] hover:bg-[#003347]/80 animate-navAnimation [animation-delay:0ms]">
          <Link href="#" className="flex items-center h-full px-6">Home</Link>
        </li>
        <li className="h-20 shadow-[-3rem_3rem_3rem_rgba(0,0,0,0.7)] bg-[#003347] hover:bg-[#003347]/80 animate-navAnimation [animation-delay:200ms]">
          <Link href="#" className="flex items-center h-full px-6">About</Link>
        </li>
        <li className="h-20 shadow-[-3rem_3rem_3rem_rgba(0,0,0,0.7)] bg-[#003347] hover:bg-[#003347]/80 animate-navAnimation [animation-delay:400ms]">
          <Link href="#" className="flex items-center h-full px-6">Services</Link >
        </li>
        <li className="h-20 shadow-[-3rem_3rem_3rem_rgba(0,0,0,0.7)] bg-[#003347] hover:bg-[#003347]/80 animate-navAnimation [animation-delay:600ms]">
          <Link href="#" className="flex items-center h-full px-6">Resources</Link >
        </li>
        <li className="h-20 shadow-[-3rem_3rem_3rem_rgba(0,0,0,0.7)] bg-[#003347] hover:bg-[#003347]/80 animate-navAnimation [animation-delay:600ms]">
          <Link href="#" className="flex items-center h-full px-6">Contact</Link >
        </li>
      </ul>
      {/* End Of Nav */}
    </div>
  );
};

export default Navbar;