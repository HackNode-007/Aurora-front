'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    const navItems = [
        { label: 'Home', href: '#home' },
        { label: 'Problems', href: '#problems' },
        { label: 'Solutions', href: '#solutions' },
        { label: 'Wallet', href: '#wallet' },
        { label: 'Customers', href: '#customers' },
    ];

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center">
                <div
                    className={`flex items-center gap-6 transition-all duration-500 ${
                        isScrolled
                            ? 'bg-white/40 backdrop-blur-md shadow-md rounded-full px-7 py-3 h-16 max-w-6xl mt-3'
                            : 'bg-transparent px-10 py-6 h-20 w-full'
                    }`}
                >
                    <Link
                        href="/"
                        className={`font-bold tracking-tight text-gray-800 ${
                            isScrolled ? 'text-xl' : 'text-2xl'
                        }`}
                    >
                        Aurora
                    </Link>

                    <nav className="hidden md:flex flex-1 justify-center gap-6">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || item.href === '#home';
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`relative font-medium transition ${
                                        isActive
                                            ? 'text-gray-900'
                                            : 'text-gray-600 hover:text-gray-900'
                                    } ${isScrolled ? 'text-base' : 'text-lg'}`}
                                >
                                    {item.label}
                                    {isActive && (
                                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gray-900 rounded-full" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-3 ml-auto">
                        <Link
                            href="/register"
                            className={`hidden sm:inline-block font-medium rounded-full shadow-sm transition text-white
                                ${isScrolled ? 'px-5 py-2 text-sm' : 'px-6 py-2.5 text-base'}
                                bg-gradient-to-r from-blue-600 via-blue-400 to-blue-200 hover:from-blue-700 hover:via-blue-500 hover:to-blue-300`}
                        >
                            Get Started
                        </Link>

                        <button
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
                            aria-label="Toggle menu"
                        >
                            <div className="space-y-1">
                                <span
                                    className={`block h-0.5 w-5 bg-gray-800 transition transform ${
                                        isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                                    }`}
                                />
                                <span
                                    className={`block h-0.5 w-5 bg-gray-800 transition ${
                                        isMenuOpen ? 'opacity-0' : ''
                                    }`}
                                />
                                <span
                                    className={`block h-0.5 w-5 bg-gray-800 transition transform ${
                                        isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                                    }`}
                                />
                            </div>
                        </button>
                    </div>
                </div>

                {isMenuOpen && (
                    <div className="md:hidden mt-2 bg-white/80 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-4 w-[90vw] max-w-sm mx-auto animate-fade-in">
                        <nav className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="px-4 py-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/auth/register"
                                onClick={() => setIsMenuOpen(false)}
                                className="mt-2 px-4 py-3 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-200 text-white text-sm font-medium rounded-xl text-center shadow hover:from-blue-700 hover:via-blue-500 hover:to-blue-300 transition"
                            >
                                Get Started
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            <div className={isScrolled ? 'pt-24' : 'pt-32'} />
        </>
    );
}
