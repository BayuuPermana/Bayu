import React from 'react';
import {
    BarChart3,
    Boxes,
    Cpu,
    Database,
    FlaskConical,
    Layout,
    Smartphone,
    Terminal,
    Workflow,
} from 'lucide-react';

interface SkillItem {
    name: string;
    slug?: string;
    fallbackIcon?: React.ReactNode;
}

const TechStack = () => {
    const skills: Array<{ category: string; icon: React.ReactNode; items: SkillItem[] }> = [
        {
            category: 'Frontend & UI',
            icon: <Layout className="w-5 h-5" />,
            items: [
                { name: 'React', slug: 'react' },
                { name: 'Next.js', slug: 'nextdotjs' },
                { name: 'Vue 3', slug: 'vuedotjs' },
                { name: 'Nuxt', slug: 'nuxt' },
                { name: 'TypeScript', slug: 'typescript' },
                { name: 'Tailwind CSS', slug: 'tailwindcss' },
                { name: 'Vite', slug: 'vite' },
                { name: 'Radix UI', slug: 'radixui' },
                { name: 'Motion', slug: 'framer' },
            ],
        },
        {
            category: '3D, Maps & Visualization',
            icon: <Boxes className="w-5 h-5" />,
            items: [
                { name: 'Three.js', slug: 'threedotjs' },
                { name: 'WebGL / GLSL', slug: 'webgl' },
                { name: 'Leaflet', slug: 'leaflet' },
                { name: 'Chart.js', slug: 'chartdotjs' },
                {
                    name: 'Recharts',
                    fallbackIcon: (
                        <BarChart3
                            className="w-4 h-4 text-zinc-700 dark:text-zinc-300 opacity-75"
                            aria-hidden="true"
                        />
                    ),
                },
            ],
        },
        {
            category: 'Mobile & Desktop',
            icon: <Smartphone className="w-5 h-5" />,
            items: [
                { name: 'Flutter', slug: 'flutter' },
                { name: 'Dart', slug: 'dart' },
                { name: 'React Native', slug: 'react' },
                { name: 'Expo', slug: 'expo' },
                { name: 'Kotlin', slug: 'kotlin' },
                { name: 'Jetpack Compose', slug: 'jetpackcompose' },
                { name: 'Tauri', slug: 'tauri' },
            ],
        },
        {
            category: 'AI & Data Workflows',
            icon: <Cpu className="w-5 h-5" />,
            items: [
                { name: 'Python', slug: 'python' },
                { name: 'Google Gemini', slug: 'googlegemini' },
                { name: 'Jupyter', slug: 'jupyter' },
                {
                    name: 'ComfyUI',
                    fallbackIcon: (
                        <Workflow
                            className="w-4 h-4 text-zinc-700 dark:text-zinc-300 opacity-75"
                            aria-hidden="true"
                        />
                    ),
                },
                { name: 'n8n', slug: 'n8n' },
            ],
        },
        {
            category: 'Runtime & Systems',
            icon: <Database className="w-5 h-5" />,
            items: [
                { name: 'Bun', slug: 'bun' },
                { name: 'Node.js', slug: 'nodedotjs' },
                { name: 'FastAPI', slug: 'fastapi' },
                { name: 'Rust', slug: 'rust' },
                { name: 'PostgreSQL', slug: 'postgresql' },
                { name: 'SQLite', slug: 'sqlite' },
            ],
        },
        {
            category: 'DevOps & Tooling',
            icon: <Terminal className="w-5 h-5" />,
            items: [
                { name: 'Docker', slug: 'docker' },
                { name: 'Git', slug: 'git' },
                { name: 'GitHub', slug: 'github' },
                { name: 'Linux', slug: 'linux' },
                { name: 'Vercel', slug: 'vercel' },
                {
                    name: 'Playwright',
                    fallbackIcon: (
                        <FlaskConical
                            className="w-4 h-4 text-zinc-700 dark:text-zinc-300 opacity-75"
                            aria-hidden="true"
                        />
                    ),
                },
            ],
        },
    ];

    return (
        <section
            id="stack"
            className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#09090b] transition-colors duration-200"
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
                        Tech Stack
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400 text-base">
                        Core frameworks, graphics engines, and platform tools across recent 2026 builds.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skills.map((group) => (
                        <div
                            key={group.category}
                            className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5"
                        >
                            <div className="flex items-center gap-2.5 mb-4">
                                <div className="text-emerald-600 dark:text-emerald-400">
                                    {group.icon}
                                </div>
                                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                                    {group.category}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <div
                                        key={`${group.category}-${item.name}`}
                                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                                    >
                                        {item.slug ? (
                                            <img
                                                src={`https://cdn.simpleicons.org/${item.slug}`}
                                                alt={item.name}
                                                width={16}
                                                height={16}
                                                className="w-4 h-4 dark:invert opacity-75"
                                                onError={(e) => (e.currentTarget.style.display = 'none')}
                                            />
                                        ) : (
                                            item.fallbackIcon ?? (
                                                <Workflow
                                                    className="w-4 h-4 text-zinc-700 dark:text-zinc-300 opacity-75"
                                                    aria-hidden="true"
                                                />
                                            )
                                        )}
                                        <span className="text-zinc-700 dark:text-zinc-300 text-sm">
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
