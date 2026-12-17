import React from 'react';
import { EnvelopeSimple, GithubLogo, InstagramLogo, XLogo } from '@phosphor-icons/react';

const Contact = () => {
    return (
        <section
            id="contact"
            className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0e] transition-colors duration-200"
        >
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold mb-5 tracking-tight text-zinc-900 dark:text-zinc-50">
                    Get in Touch
                </h2>
                <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Open to technical collaborations and engineering roles. If you need a developer experienced in analytical systems and web architecture, let's connect.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                    <a
                        href="mailto:exp.bayupermana@gmail.com"
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-sm active:scale-[0.98] transition-transform whitespace-nowrap"
                    >
                        <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                        <span>Send Email</span>
                    </a>
                    <a
                        href="https://github.com/BayuuPermana"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#fafafa] dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-lg font-semibold text-sm hover:border-zinc-300 dark:hover:border-zinc-700 active:scale-[0.98] transition-transform whitespace-nowrap"
                    >
                        <GithubLogo size={18} weight="regular" aria-hidden="true" />
                        <span>GitHub Profile</span>
                    </a>
                </div>

                <div className="flex justify-center gap-6 text-zinc-500 dark:text-zinc-400">
                    <a
                        href="https://x.com/4beyu"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X.com"
                        className="p-2 rounded-lg hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                        <XLogo size={22} weight="regular" aria-hidden="true" />
                    </a>
                    <a
                        href="https://instagram.com/bayu_permanayogaa"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="p-2 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                        <InstagramLogo size={22} weight="regular" aria-hidden="true" />
                    </a>
                </div>

                <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 text-sm">
                    &copy; {new Date().getFullYear()} Bayu Permana. Built with React and Tailwind CSS.
                </div>
            </div>
        </section>
    );
};

export default Contact;
