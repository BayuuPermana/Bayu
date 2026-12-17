import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Sun, Moon, Menu, X } from 'lucide-react';

interface NavigationProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ theme, toggleTheme }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const sentinelRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry) {
                    setIsScrolled(!entry.isIntersecting);
                }
            },
            { threshold: 0 }
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    const navItems = ['Home', 'Recognition', 'Contributions', 'Projects', 'About', 'Stack', 'Contact'];

    return (
        <>
            <div
                ref={sentinelRef}
                aria-hidden="true"
                className="absolute top-0 left-0 h-12 w-full pointer-events-none"
            />
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 ${
                    isScrolled
                        ? 'bg-[#fafafa]/95 dark:bg-[#09090b]/95 border-b border-zinc-200 dark:border-zinc-800 py-3'
                        : 'bg-transparent py-4'
                }`}
            >
                <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <img
                            src={`${import.meta.env.BASE_URL}favicon.svg`}
                            alt=""
                            aria-hidden="true"
                            width={28}
                            height={28}
                            className="w-7 h-7 rounded-md shrink-0"
                        />
                        <span>
                            Bayuu<span className="text-emerald-600 dark:text-emerald-400">Permana</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 items-center">
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'Blog', path: '/blog' },
                        ].map((item) => {
                            const isActive =
                                item.path === '/'
                                    ? location.pathname === '/'
                                    : location.pathname.startsWith(item.path);

                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap hover:bg-zinc-200/60 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 ${
                                        isActive
                                            ? 'text-emerald-600 dark:text-emerald-400 bg-zinc-200/70 dark:bg-zinc-900'
                                            : ''
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="p-2 rounded-lg border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 active:scale-[0.98] transition-transform text-zinc-600 dark:text-zinc-400 cursor-pointer"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <a
                            href="https://github.com/BayuuPermana"
                            target="_blank"
                            rel="noreferrer"
                            className="hidden sm:inline-flex px-3.5 py-2 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] rounded-lg text-xs font-medium transition-transform items-center gap-2 whitespace-nowrap"
                        >
                            <Github size={14} />
                            <span>GitHub</span>
                        </a>
                        <button
                            type="button"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                            className="md:hidden p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-[#fafafa] dark:bg-[#09090b] border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 flex flex-col gap-2">
                        {navItems.map((item) => (
                            <Link
                                key={item}
                                to={`/#${item.toLowerCase()}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-left py-2 text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-sm font-medium"
                            >
                                {item}
                            </Link>
                        ))}
                        <Link
                            to="/blog"
                            className="py-2 text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-sm font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Blog
                        </Link>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navigation;
