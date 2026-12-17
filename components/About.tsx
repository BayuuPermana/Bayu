import React from 'react';
import { Code2 } from 'lucide-react';
import { GITHUB_CONTRIBUTIONS } from '../data/githubContributions';
import { WORKS } from '../data/works';

const About = () => {
    return (
        <section
            id="about"
            className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0e] transition-colors duration-200"
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div>
                        <div className="bg-[#fafafa] dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 md:p-10">
                            <Code2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mb-6" aria-hidden="true" />
                            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">
                                Product &amp; Systems Focus
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                                Building production web, mobile, and interactive 3D interfaces where complex domain workflows become fast, clear software.
                            </p>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                Recent 2026 builds span <em>SATU PABOI</em> (orthopedic web portal and Flutter mobile app), <em>Return-to-Sport</em> (athlete rehab studio with 3D motion tracking), <em>Jumedic</em> (AI medical record assistant), and <em>VALIKES-JKN</em> / <em>SIMRS</em> clinical audit workspaces.
                            </p>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight text-zinc-900 dark:text-zinc-50">
                            Professional Profile
                        </h2>
                        <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 mb-5 leading-relaxed">
                            I am <strong className="text-zinc-900 dark:text-zinc-50">Bayu Permana</strong>, a Software Engineer focused on shipping cross-platform applications across healthcare, clinical analytics, AI-assisted workflows, and interactive 3D web experiences.
                        </p>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
                            My current work combines React, Next.js, Nuxt/Vue 3, TypeScript, Flutter, Three.js/WebGL, and Python-backed AI interfaces into cohesive, production-ready products.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                            <div>
                                <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50 mb-1">
                                    {WORKS.length}
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                                    Visual Projects
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400 mb-1">
                                    {GITHUB_CONTRIBUTIONS.totalContributions.toLocaleString('en-US')}
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                                    Yearly Contributions
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
