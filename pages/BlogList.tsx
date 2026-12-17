import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import SEO from '../components/SEO';
import { getAllPosts } from '../utils/posts';

const BlogList = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const allPosts = getAllPosts();

    const filteredPosts = allPosts.filter((post) => {
        const query = searchQuery.toLowerCase();
        return (
            post.data.title.toLowerCase().includes(query) ||
            post.data.description.toLowerCase().includes(query) ||
            post.data.tags.some((tag) => tag.toLowerCase().includes(query))
        );
    });

    return (
        <div className="min-h-[100dvh] pt-24 pb-12 px-6">
            <SEO
                title="Blog"
                description="Thoughts, tutorials, and other digital artifacts from Bayu Permana."
                slug="blog"
            />
            <div className="container mx-auto max-w-4xl">
                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 leading-tight">
                        Blog
                    </h1>
                    <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-8">
                        Engineering notes, tutorials, and technical write-ups.
                    </p>

                    <div className="relative max-w-md">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                        <input
                            type="text"
                            aria-label="Search blog posts"
                            placeholder="Search posts, tags, or topics..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-10 py-2.5 rounded-lg bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 focus:border-emerald-600 dark:focus:border-emerald-400 outline-none transition-colors text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                aria-label="Clear blog search"
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </header>

                {filteredPosts.length === 0 ? (
                    <div className="p-12 text-center border border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl bg-white dark:bg-[#111113]">
                        <p className="text-zinc-600 dark:text-zinc-400">
                            {searchQuery ? `No posts matching "${searchQuery}".` : 'No blog posts published yet.'}
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {filteredPosts.map((post) => (
                            <article
                                key={post.slug}
                                className="group p-6 rounded-xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 hover:border-emerald-600/50 dark:hover:border-emerald-400/50 transition-colors duration-200"
                            >
                                <Link to={`/blog/${post.slug}`} className="block">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                                        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                            {post.data.title}
                                        </h2>
                                        <time className="text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                                            {new Date(post.data.date).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                        </time>
                                    </div>
                                    <p className="text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                                        {post.data.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {post.data.tags?.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export const Component = BlogList;
export default BlogList;
