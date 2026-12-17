import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ChevronLeft, Calendar, Tag } from 'lucide-react';
import CodeBlock from '../components/CodeBlock';
import SEO from '../components/SEO';
import { getPostBySlug, getAllPostSlugs } from '../utils/posts';
import remarkGfm from 'remark-gfm';

const BlogPost = () => {
    const { slug } = useParams<{ slug: string }>();

    const post = getPostBySlug(slug || '');

    if (!post) {
        return (
            <div className="min-h-[100dvh] pt-24 pb-20 px-6">
                <div className="container mx-auto max-w-3xl text-center text-zinc-500">
                    Post not found.{' '}
                    <Link to="/blog" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                        Back to blog
                    </Link>
                </div>
            </div>
        );
    }

    const { data, content } = post;

    return (
        <div className="min-h-[100dvh] pt-24 pb-20 px-6">
            <SEO
                title={data.title}
                description={data.description}
                slug={slug}
                date={data.date}
                tags={data.tags}
            />
            <article className="container mx-auto max-w-3xl">
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-8 group"
                >
                    <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Blog
                </Link>

                <header className="mb-12">
                    <div className="flex flex-wrap gap-4 items-center text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                        <div className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            {new Date(data.date || '2026-01-01').toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </div>
                        {data.tags && (
                            <div className="flex items-center gap-1.5">
                                <Tag size={14} />
                                <div className="flex gap-2">
                                    {data.tags.map((tag: string) => (
                                        <span key={tag}>#{tag}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
                        {data.title || 'Untitled'}
                    </h1>
                    {data.description && (
                        <p className="text-xl text-zinc-600 dark:text-zinc-400 italic border-l-4 border-emerald-600 dark:border-emerald-400 pl-4">
                            {data.description}
                        </p>
                    )}
                </header>

                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            code({ inline, className, children }: any) {
                                const match = /language-(\w+)/.exec(className || '');
                                return !inline && match ? (
                                    <CodeBlock className={className}>
                                        {children}
                                    </CodeBlock>
                                ) : (
                                    <code className={className}>{children}</code>
                                );
                            },
                            table: ({ children }) => (
                                <div className="overflow-x-auto my-8 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                                    <table className="min-w-full border-collapse m-0">
                                        {children}
                                    </table>
                                </div>
                            ),
                            thead: ({ children }) => (
                                <thead className="bg-zinc-100 dark:bg-zinc-900">
                                    {children}
                                </thead>
                            ),
                            th: ({ children }) => (
                                <th className="px-6 py-4 text-left text-xs font-bold text-zinc-600 dark:text-zinc-300 uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                                    {children}
                                </th>
                            ),
                            td: ({ children }) => (
                                <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800 last:border-b-0">
                                    {children}
                                </td>
                            ),
                        }}
                    >
                        {content}
                    </ReactMarkdown>
                </div>

                <footer className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                    <Link
                        to="/blog"
                        className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium"
                    >
                        &larr; View all posts
                    </Link>
                </footer>
            </article>
        </div>
    );
};

export const Component = BlogPost;

export function getStaticPaths() {
    return getAllPostSlugs();
}

export default BlogPost;
