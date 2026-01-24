"use client";

import Link from "next/link";

export default function GuidesPage() {
  const guides = [
    {
      title: "Create Your First Screen",
      description: "Step-by-step guide to build a complete feature using MVVM pattern.",
      href: "/docs/guides/first-screen",
      icon: "🎨",
      category: "Getting Started",
    },
    {
      title: "API Integration",
      description: "Learn how to fetch and manage remote data using React Query.",
      href: "/docs/guides/api",
      icon: "🌐",
      category: "Data Management",
    },
    {
      title: "Add a New Language",
      description: "Implement internationalization and add support for multiple languages.",
      href: "/docs/guides/language",
      icon: "🌍",
      category: "Localization",
    },
    {
      title: "Custom Components",
      description: "Build reusable UI components following best practices.",
      href: "/docs/guides/components",
      icon: "🧩",
      category: "UI Development",
    },
    {
      title: "Theme Customization",
      description: "Customize colors, fonts, and styles for your app's theme.",
      href: "/docs/guides/theming",
      icon: "🎨",
      category: "Styling",
    },
    {
      title: "Form Handling",
      description: "Master form validation with React Hook Form and Zod schemas.",
      href: "/docs/concepts/forms",
      icon: "📝",
      category: "Forms",
    },
    {
      title: "State Management",
      description: "Use Zustand stores for global state with MMKV persistence.",
      href: "/docs/concepts/state",
      icon: "🗄️",
      category: "State",
    },
    {
      title: "Navigation Setup",
      description: "Configure routes, deep linking, and navigation patterns.",
      href: "/docs/concepts/navigation",
      icon: "🧭",
      category: "Navigation",
    },
  ];

  const categories = Array.from(new Set(guides.map(g => g.category)));

  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Guides</h1>
      <p className="lead">
        Learn how to build features, integrate APIs, customize your app, and follow best practices.
      </p>

      {categories.map((category) => (
        <div key={category} className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">{category}</h2>
          <div className="not-prose grid md:grid-cols-2 gap-4">
            {guides
              .filter((guide) => guide.category === category)
              .map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group glass rounded-xl p-6 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{guide.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-slate-400 text-sm">
                        {guide.description}
                      </p>
                    </div>
                    <svg
                      className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      ))}

      <div className="not-prose mt-12 p-6 glass rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-2">
          Can't find what you're looking for?
        </h3>
        <p className="text-slate-400 text-sm mb-4">
          Check out the complete documentation or open an issue on GitHub.
        </p>
        <div className="flex gap-3">
          <Link
            href="/docs"
            className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            Browse Docs
          </Link>
          <a
            href="https://github.com/pedrohbl03/phl-rn-boilerplate/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg glass text-white text-sm font-medium hover:bg-white/10 transition-colors"
          >
            Open Issue
          </a>
        </div>
      </div>
    </div>
  );
}
