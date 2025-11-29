import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

interface HeaderProps {
    activeSection: string | null;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const linkClasses = (href: string) => 
        `px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 ${
            `#${activeSection}` === href 
            ? 'text-spirit-terra' 
            : 'text-gray-200 hover:text-white'
        }`;

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-spirit-green shadow-lg py-2' : 'bg-transparent py-4'}`}>
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex-shrink-0">
                        <a href="#home" className="text-2xl font-bold text-white font-heading tracking-wider">
                            SPIRIT KAFEBAR
                        </a>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-2">
                            {NAV_LINKS.map(link => (
                                <a key={link.name} href={link.href} className={linkClasses(link.href)}>
                                    {link.name}
                                </a>
                            ))}
                            <a href="#contact" className="ml-4 bg-spirit-terra hover:bg-[#b06550] text-white px-5 py-2 rounded-full text-sm font-semibold uppercase transition-transform hover:scale-105 shadow-md">
                                Rezerviši
                            </a>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none">
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-spirit-green border-t border-white/10 shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {NAV_LINKS.map(link => (
                            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className={`block px-3 py-3 rounded-md text-base font-medium ${`#${activeSection}` === link.href ? 'text-spirit-terra bg-black/20' : 'text-gray-100 hover:bg-white/10'}`}>
                                {link.name}
                            </a>
                        ))}
                        <a href="#contact" onClick={() => setIsOpen(false)} className="block mt-4 text-center bg-spirit-terra text-white py-3 rounded-full font-bold uppercase">
                            Rezerviši
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};