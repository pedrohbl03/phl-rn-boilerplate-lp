"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function DocsPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      {/* Header */}
      <div className="not-prose mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Documentation
        </h1>
        <p className="text-xl text-slate-400">
          Learn how to build amazing mobile apps with PHL RN Boilerplate.
        </p>
      </div>

      {/* Quick Start Cards */}
      <div className="not-prose grid md:grid-cols-2 gap-4 mb-12">
        <Link
          href="/docs/getting-started"
          className="group glass rounded-xl p-6 hover:bg-white/10 transition-all"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Getting Started
          </h3>
          <p className="text-slate-400 text-sm">
            Install and configure your first project in minutes.
          </p>
        </Link>

        <Link
          href="/docs/architecture"
          className="group glass rounded-xl p-6 hover:bg-white/10 transition-all"
        >
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            Architecture
          </h3>
          <p className="text-slate-400 text-sm">
            Understand the MVVM pattern and project structure.
          </p>
        </Link>

        <Link
          href="/docs/guides"
          className="group glass rounded-xl p-6 hover:bg-white/10 transition-all"
        >
          <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            Guides
          </h3>
          <p className="text-slate-400 text-sm">
            Learn best practices and common patterns.
          </p>
        </Link>

        <Link
          href="/docs/api"
          className="group glass rounded-xl p-6 hover:bg-white/10 transition-all"
        >
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
            API Reference
          </h3>
          <p className="text-slate-400 text-sm">
            Complete reference for all hooks and components.
          </p>
        </Link>
      </div>

      <Callout type="info">
        This documentation is for PHL RN Boilerplate using Expo SDK 54 and React Native 0.81.5.
      </Callout>

      <h2>What is PHL RN Boilerplate?</h2>
      <p>
        PHL RN Boilerplate is a production-ready React Native starter template that implements
        best practices, modern architecture patterns, and essential libraries to help you build
        mobile applications faster.
      </p>

      <h2>Key Features</h2>
      <ul>
        <li><strong>MVVM Architecture</strong> - Clear separation of concerns</li>
        <li><strong>TypeScript</strong> - Full type safety across the codebase</li>
        <li><strong>Expo Router</strong> - File-based navigation with deep linking</li>
        <li><strong>State Management</strong> - Zustand for global state, React Query for server state</li>
        <li><strong>Styling</strong> - NativeWind (Tailwind CSS for React Native)</li>
        <li><strong>Internationalization</strong> - i18next with multiple language support</li>
        <li><strong>Storage</strong> - MMKV for high-performance persistence</li>
        <li><strong>Form Management</strong> - React Hook Form with Zod validation</li>
      </ul>

      <h2>Quick Installation</h2>
      <CodeBlock language="bash">
{`npx create-expo-app my-app -t phl-rn-boilerplate
cd my-app
npx expo prebuild
yarn start`}
      </CodeBlock>

      <Callout type="warning">
        Make sure you have Node.js 18+ installed before starting.
      </Callout>

      <h2>Next Steps</h2>
      <p>
        Ready to start building? Check out these resources:
      </p>
      <ul>
        <li>
          <Link href="/docs/getting-started" className="text-blue-400 hover:text-blue-300">
            Getting Started Guide
          </Link> - Set up your development environment
        </li>
        <li>
          <Link href="/docs/architecture" className="text-blue-400 hover:text-blue-300">
            Architecture Overview
          </Link> - Understand the MVVM pattern
        </li>
        <li>
          <Link href="/docs/guides/first-screen" className="text-blue-400 hover:text-blue-300">
            Create Your First Screen
          </Link> - Build a complete feature
        </li>
      </ul>
    </div>
  );
}
