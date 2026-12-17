import React, { useState, useEffect } from 'react';
import { scrollToSection } from '../utils/scroll';

interface NavItem {
    id: string;
    label: string;
}

const navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'recognition', label: 'Recognition' },
    { id: 'contributions', label: 'Contributions' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'stack', label: 'Stack' },
    { id: 'contact', label: 'Contact' },
];

const SectionHUD: React.FC = () => {
    const [activeSection, setActiveSection] = useState<string>('home');

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-40% 0px -40% 0px',
            threshold: 0,
        };

        const handleIntersect = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersect, observerOptions);

        navItems.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3.5 items-end">
            {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="group flex items-center gap-2.5 py-1 pl-3 pr-1 transition-colors rounded-lg hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 cursor-pointer"
                        aria-label={`Scroll to ${item.label}`}
                    >
                        <span
                            className={`text-xs font-medium transition-opacity duration-200 whitespace-nowrap ${
                                isActive
                                    ? 'opacity-100 text-emerald-600 dark:text-emerald-400'
                                    : 'opacity-0 group-hover:opacity-80 text-zinc-700 dark:text-zinc-300'
                            }`}
                        >
                            {item.label}
                        </span>

                        <div
                            className={`w-2 h-2 rounded-full transition-colors duration-200 border ${
                                isActive
                                    ? 'bg-emerald-600 dark:bg-emerald-400 border-emerald-600 dark:border-emerald-400'
                                    : 'bg-transparent border-zinc-400 dark:border-zinc-600 group-hover:border-emerald-600 dark:group-hover:border-emerald-400'
                            }`}
                        />
                    </button>
                );
            })}
        </div>
    );
};

export default SectionHUD;
