"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';

const NavbarEN = ({ onSwitchLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: 'Vision', href: '#vision' },
    { name: 'About', href: '#about' },
    { name: 'Centers', href: '#centers' },
    { name: 'Services', href: '#services' },
    { name: 'Courses', href: '#courses' },
    { name: 'Partners', href: '#partners' },
  ];

  return (
    <nav className="fixed top-0 w-full h-[80px] bg-white/85 dark:bg-slate-900/85 backdrop-blur-md z-50 shadow-sm transition-all">
      <div className="container h-full flex justify-between items-center">
        {/* Brand Area */}
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl md:text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Lifelong Learning Initiative
          </Link>
          
          <div className="hidden lg:flex items-center gap-4 ml-5 border-l border-gray-300 dark:border-gray-700 pl-5">
             <div className="relative w-10 h-10">
                <Image src="/assets/logo_alex.png" alt="Alexandria Logo" fill className="object-contain" />
             </div>
             <div className="relative w-10 h-10">
                <Image src="/assets/logo_unesco.png" alt="UNESCO Logo" fill className="object-contain" />
             </div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8 items-center">
            <ul className="flex gap-6 font-bold text-text-main dark:text-gray-200">
                {navLinks.map((link) => (
                    <li key={link.name}>
                        <a href={link.href} className="relative hover:text-primary transition-colors after:content-[''] after:absolute after:w-0 after:h-[3px] after:-bottom-[6px] after:left-0 after:bg-primary after:transition-all hover:after:w-full rounded-[2px]">
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>

            <div className="flex gap-4 items-center border-l border-gray-300 dark:border-gray-700 pl-4">
                <button 
                  onClick={onSwitchLang} 
                  className="font-bold text-sm hover:text-primary transition-colors"
                >
                  العربية
                </button>
                <button 
                  onClick={toggleTheme} 
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label="Toggle Theme"
                >
                    {isDark ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-gray-600" />}
                </button>
            </div>
        </div>

        {/* Mobile Toggle */}
        <button 
            className="lg:hidden text-2xl text-text-main dark:text-white p-2" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
        >
            {isOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
            <div className="absolute top-[80px] left-0 w-full bg-white dark:bg-slate-900 shadow-lg border-t border-gray-100 dark:border-gray-800 flex flex-col p-6 gap-4 lg:hidden">
                <ul className="flex flex-col gap-4 font-bold text-text-main dark:text-gray-200">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a 
                                href={link.href} 
                                className="block py-2 border-b border-gray-100 dark:border-gray-800 hover:text-primary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                     <button onClick={onSwitchLang} className="font-bold hover:text-primary">العربية</button>
                     <button onClick={toggleTheme} aria-label="Toggle Theme">
                        {isDark ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-gray-600" />}
                     </button>
                </div>
            </div>
        )}
      </div>
    </nav>
  );
};

export default NavbarEN;
