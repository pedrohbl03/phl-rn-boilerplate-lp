"use client";

import { ReactNode } from "react";
import { DocsNav } from "@/components/docs/DocsNav";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { TableOfContents } from "@/components/docs/TableOfContents";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950">
      <DocsNav />
      <div className="max-w-[1800px] mx-auto">
        <div className="flex">
          {/* Sidebar */}
          <DocsSidebar />
          
          {/* Main Content */}
          <main className="flex-1 px-8 py-12 lg:px-16">
            <article className="max-w-4xl">
              {children}
            </article>
          </main>

          {/* Table of Contents - Right Sidebar */}
          <aside className="hidden xl:block w-64 py-12 px-6 border-l border-slate-800/50">
            <div className="sticky top-24">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                On This Page
              </p>
              <TableOfContents />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
