import React from 'react';
import { ArrowUpRight, Award } from 'lucide-react';

interface RecognitionHighlight {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  caption: string;
  linkLabel: string;
  href: string;
}

const RECOGNITION_HIGHLIGHTS: ReadonlyArray<RecognitionHighlight> = [
  {
    id: 'gemini-arena-winner',
    image: 'recognition/gemini-arena-winner.jpg',
    imageAlt: 'Google Indonesia official Instagram post announcing the winners of Gemini Arena',
    title: 'Official Winner Announcement',
    caption: 'Published by Google Indonesia on March 13, 2026 recognizing each captain bracket winner.',
    linkLabel: 'Google Indonesia Post',
    href: 'https://www.instagram.com/p/DV2VfFjEp2Z/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    id: 'gemini-arena-entry',
    image: 'recognition/gemini-arena-entry.jpg',
    imageAlt: 'BayuuPermana Gemini Arena Instagram submission under #GeminiArenaNabila and #GeminiUINMalang',
    title: 'Gemini Arena Participation',
    caption: 'Submitted under #GeminiArena, #GeminiArenaNabila, and #GeminiUINMalang on January 1, 2026.',
    linkLabel: 'Competition Post',
    href: 'https://www.instagram.com/p/DS90jT8ksRe/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
];

const Recognition: React.FC = () => {
  return (
    <section
      id="recognition"
      className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0e] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <img
                src="https://cdn.simpleicons.org/google"
                alt="Google"
                width={16}
                height={16}
                className="w-4 h-4 dark:invert"
              />
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                Google Indonesia
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Winner, Google Indonesia Gemini Arena
            </h2>

            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[65ch]">
              Named a bracket winner in the Google Indonesia Gemini Arena competition concluded in March 2026, representing the UIN Malang cohort under captain Nabila.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {['#GeminiArena', '#GeminiArenaNabila', '#GeminiUINMalang'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              <Award size={18} aria-hidden="true" />
              <span>Verified event win, March 2026</span>
            </div>
          </div>

          {/* Right Media Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {RECOGNITION_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="bg-[#fafafa] dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}${item.image}`}
                    alt={item.imageAlt}
                    width={1080}
                    height={1350}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                    {item.caption}
                  </p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recognition;
