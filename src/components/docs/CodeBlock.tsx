"use client";

import { ReactNode } from "react";

interface CodeBlockProps {
  children: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ children, language = "typescript", title }: CodeBlockProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(children);
  };

  return (
    <div className="not-prose my-6">
      <div className="rounded-xl overflow-hidden bg-slate-900/50 border border-slate-800/50">
        {/* Header */}
        {(title || language) && (
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-700/50">
            <span className="text-xs text-slate-400 font-mono">
              {title || language}
            </span>
            <button
              onClick={handleCopy}
              className="text-slate-400 hover:text-white transition-colors p-1 rounded hover:bg-slate-700/50"
              title="Copy code"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        )}
        {/* Code */}
        <div className="p-4 overflow-x-auto">
          <pre className="text-sm">
            <code className="text-slate-300 font-mono">{children}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
