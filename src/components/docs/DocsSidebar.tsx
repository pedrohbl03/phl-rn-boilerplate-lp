"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  title: string;
  href: string;
  items?: NavItem[];
}

const navigation: NavItem[] = [
  {
    title: "Getting Started",
    href: "/docs/getting-started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/getting-started" },
      { title: "Project Structure", href: "/docs/project-structure" },
      { title: "Prebuild", href: "/docs/prebuild" },
    ],
  },
  {
    title: "Architecture",
    href: "/docs/architecture",
    items: [
      { title: "MVVM Pattern", href: "/docs/architecture" },
      { title: "Model Layer", href: "/docs/architecture/model" },
      { title: "View Layer", href: "/docs/architecture/view" },
      { title: "ViewModel Layer", href: "/docs/architecture/viewmodel" },
    ],
  },
  {
    title: "Core Concepts",
    href: "/docs/concepts",
    items: [
      { title: "Navigation", href: "/docs/concepts/navigation" },
      { title: "State Management", href: "/docs/concepts/state" },
      { title: "Styling", href: "/docs/concepts/styling" },
      { title: "Internationalization", href: "/docs/concepts/i18n" },
      { title: "Storage", href: "/docs/concepts/storage" },
      { title: "Forms", href: "/docs/concepts/forms" },
      { title: "Data Fetching", href: "/docs/concepts/data-fetching" },
    ],
  },
  {
    title: "Guides",
    href: "/docs/guides",
    items: [
      { title: "Create a Screen", href: "/docs/guides/first-screen" },
      { title: "API Integration", href: "/docs/guides/api" },
      { title: "Add a Language", href: "/docs/guides/language" },
      { title: "Custom Components", href: "/docs/guides/components" },
      { title: "Theme Customization", href: "/docs/guides/theming" },
    ],
  },
  {
    title: "Deployment",
    href: "/docs/deployment",
    items: [
      { title: "Build for Production", href: "/docs/deployment" },
      { title: "EAS Build", href: "/docs/deployment/eas" },
      { title: "App Store", href: "/docs/deployment/ios" },
      { title: "Play Store", href: "/docs/deployment/android" },
    ],
  },
];

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:block w-64 border-r border-slate-800/50 py-12 px-6 overflow-y-auto sticky top-16 h-[calc(100vh-4rem)]">
      <nav className="space-y-8">
        {navigation.map((section) => (
          <div key={section.title}>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              {section.title}
            </h4>
            {section.items && (
              <ul className="space-y-2">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block text-sm py-1.5 px-3 rounded-lg transition-colors ${
                          isActive
                            ? "bg-blue-500/10 text-blue-400 font-medium"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
