import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GITHUB_CONTRIBUTIONS } from '../data/githubContributions';
import { WORKS } from '../data/works';

interface HeroProps {
    scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
    return (
        <section
            id="home"
            className="min-h-[100dvh] flex items-center pt-24 pb-16 bg-[#fafafa] dark:bg-[#09090b] transition-colors duration-200"
        >
            <div className="max-w-6xl mx-auto px-6 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left Column: Primary Statement */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                        <p className="text-xs font-mono uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
                            Bayu Permana
                        </p>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.08]">
                            Data Systems Engineer &amp; Full-Stack Developer
                        </h1>

                        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-[54ch] leading-relaxed">
                            Building resilient web applications, clinical platforms, and analytical data interfaces across web, mobile, and desktop.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => scrollToSection('projects')}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 font-semibold text-sm rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                            >
                                <span>View Visual Works</span>
                                <ArrowRight size={16} aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollToSection('contact')}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold text-sm rounded-lg hover:border-zinc-300 dark:hover:border-zinc-700 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                            >
                                <span>Contact</span>
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Verified Engineering Ledger */}
                    <div className="lg:col-span-5">
                        <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl divide-y divide-zinc-200 dark:divide-zinc-800">
                            <button
                                type="button"
                                onClick={() => scrollToSection('projects')}
                                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors rounded-t-xl cursor-pointer"
                            >
                                <div>
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                                        Visual Works &amp; Snapshots
                                    </div>
                                    <div className="text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                                        {WORKS.length} Projects
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            </button>

                            <button
                                type="button"
                                onClick={() => scrollToSection('contributions')}
                                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors cursor-pointer"
                            >
                                <div>
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                                        53-Week GitHub Activity
                                    </div>
                                    <div className="text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
                                        {GITHUB_CONTRIBUTIONS.totalContributions.toLocaleString('en-US')} Contributions
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            </button>

                            <button
                                type="button"
                                onClick={() => scrollToSection('recognition')}
                                className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors rounded-b-xl cursor-pointer"
                            >
                                <div>
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                                        Competition Recognition
                                    </div>
                                    <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                                        Google Indonesia Gemini Arena Winner
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
