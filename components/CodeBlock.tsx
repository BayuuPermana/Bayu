import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
    children: React.ReactNode;
    className?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ children, className }) => {
    const [copied, setCopied] = useState(false);

    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : '';

    const onCopy = () => {
        if (typeof navigator === 'undefined') return;
        const text = String(children).replace(/\n$/, '');
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="relative group/code my-6">
            <div className="absolute right-3 top-3 z-10 transition-opacity opacity-0 group-hover/code:opacity-100">
                <button
                    type="button"
                    onClick={onCopy}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800 active:scale-[0.98] transition-transform cursor-pointer"
                    aria-label="Copy code"
                >
                    {copied ? (
                        <>
                            <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                        </>
                    ) : (
                        <>
                            <Copy size={14} />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
            {language && (
                <div className="absolute left-4 -top-3 px-2 py-0.5 rounded-md bg-zinc-200 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 z-10">
                    {language}
                </div>
            )}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden text-sm">
                <SyntaxHighlighter
                    language={language}
                    style={vscDarkPlus}
                    customStyle={{
                        margin: 0,
                        padding: '1.5rem',
                        backgroundColor: '#1E1E1E',
                    }}
                    wrapLines={true}
                    showLineNumbers={false}
                >
                    {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
            </div>
        </div>
    );
};

export default CodeBlock;
