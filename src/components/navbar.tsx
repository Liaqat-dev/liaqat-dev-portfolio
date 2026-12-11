'use client';

import {useState, useEffect} from 'react';
import {FiMenu, FiX} from 'react-icons/fi';

const navItems = [
    {name: 'Home', href: '#home'},
    {name: 'Skills', href: '#skills'},
    {name: 'Projects', href: '#projects'},
    {name: 'Contact', href: '#contact'},
];

export default function Navbar() {
    const [active, setActive] = useState('#home');
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 120;
            for (const item of navItems) {
                const section = document.querySelector(item.href) as HTMLElement | null;
                if (
                    section &&
                    section.offsetTop <= scrollPos &&
                    section.offsetTop + section.offsetHeight > scrollPos
                ) {
                    setActive(item.href);
                }
            }
        };

        document.body.style.overflow = isMobileOpen ? 'hidden' : 'auto';
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.body.style.overflow = 'auto';
        };
    }, [isMobileOpen]);

    const link = (href: string) =>
        `transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400 ${
            active === href ? 'text-neutral-100' : 'text-neutral-400 hover:text-neutral-100'
        }`;

    return (
        <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#0a0a0b]/90 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                <a href="#home" className="font-medium text-neutral-100">Liaqat Ali</a>

                <ul className="hidden gap-8 text-sm md:flex">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <a href={item.href} className={link(item.href)}
                               aria-current={active === item.href ? 'true' : undefined}>
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <button
                    className="text-2xl text-neutral-100 md:hidden"
                    aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMobileOpen}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                >
                    {isMobileOpen ? <FiX/> : <FiMenu/>}
                </button>
            </div>

            {isMobileOpen && (
                <div className="absolute top-16 left-0 flex h-[calc(100vh-4rem)] w-full flex-col gap-2 bg-[#0a0a0b] px-4 pt-6 text-xl">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileOpen(false)}
                            className={`border-b border-white/10 py-4 ${link(item.href)}`}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}
