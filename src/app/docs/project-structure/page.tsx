"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function ProjectStructurePage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Project Structure</h1>
      <p className="lead">
        Understanding the folder organization and file conventions used in PHL RN Boilerplate.
      </p>

      <h2>Complete Structure</h2>
      <CodeBlock>
{`phl-rn-boilerplate/
├── src/
│   ├── app/                    # 📱 Expo Router (File-based routing)
│   │   ├── _layout.tsx         # Root layout with providers
│   │   └── (tabs)/             # Tab navigator group
│   │       ├── _layout.tsx     # Tabs configuration
│   │       ├── index.tsx       # Home screen
│   │       ├── arch.tsx        # Architecture demo
│   │       └── settings.tsx    # Settings screen
│   │
│   ├── components/             # 🧩 Reusable UI Components
│   │   ├── ui/                 # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── FloatingTabBar.tsx
│   │   ├── dev/                # Development tools
│   │   │   └── DebugFAB.tsx
│   │   └── index.ts
│   │
│   ├── core/                   # ⚙️ Core Configuration
│   │   └── config/
│   │       ├── bootstrap.ts    # App initialization
│   │       ├── env.ts          # Environment variables
│   │       └── index.ts
│   │
│   ├── data/                   # 💾 Data Layer
│   │   ├── api/                # HTTP clients
│   │   │   ├── client.ts       # Axios instance
│   │   │   └── endpoints/      # API endpoints
│   │   └── storage/            # Local storage
│   │       ├── mmkv.ts         # MMKV instance
│   │       └── index.ts
│   │
│   ├── domain/                 # 🎯 Domain Layer
│   │   ├── entities/           # Type definitions
│   │   │   └── user.ts
│   │   └── schemas/            # Zod validation schemas
│   │       └── user.schema.ts
│   │
│   ├── hooks/                  # 🪝 Custom React Hooks
│   │   ├── useApi.ts
│   │   ├── useForm.ts
│   │   └── index.ts
│   │
│   ├── i18n/                   # 🌍 Internationalization
│   │   ├── index.ts            # i18next setup
│   │   └── locales/
│   │       ├── pt-BR.ts
│   │       └── en-US.ts
│   │
│   ├── presentation/           # 🎨 Presentation Layer (MVVM)
│   │   ├── screens/            # Screen components (Views)
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── ArchScreen.tsx
│   │   │   ├── SettingsScreen.tsx
│   │   │   └── index.ts
│   │   └── viewmodels/         # Presentation logic
│   │       ├── useHomeViewModel.ts
│   │       ├── useArchViewModel.ts
│   │       ├── useSettingsViewModel.ts
│   │       └── index.ts
│   │
│   ├── providers/              # 🔌 Context Providers
│   │   ├── AppProvider.tsx     # Root provider
│   │   ├── ThemeProvider.tsx   # Theme management
│   │   ├── query-client.ts     # React Query setup
│   │   └── index.ts
│   │
│   ├── stores/                 # 🗄️ Global State (Zustand)
│   │   ├── app.store.ts        # App-wide state
│   │   └── index.ts
│   │
│   ├── styles/                 # 🎨 Global Styles
│   │   └── global.css          # NativeWind styles
│   │
│   └── types/                  # 📝 TypeScript Types
│       └── global.d.ts
│
├── assets/                     # 🖼️ Static Assets
│   ├── images/
│   ├── fonts/
│   └── hero-image.png
│
├── .env.example                # Environment template
├── .gitignore
├── app.json                    # Expo configuration
├── babel.config.js             # Babel configuration
├── metro.config.js             # Metro bundler config
├── package.json                # Dependencies
├── README.md                   # Project documentation
├── tailwind.config.js          # NativeWind config
└── tsconfig.json               # TypeScript config`}
      </CodeBlock>

      <h2>Key Folders Explained</h2>

      <div className="not-prose space-y-6 my-8">
        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">📱</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/app/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>Expo Router pages.</strong> Each file becomes a route. Supports nested layouts,
                groups, and dynamic routes.
              </p>
              <div className="text-sm text-slate-500">
                <code className="text-blue-400">index.tsx</code> → <code>/</code><br/>
                <code className="text-blue-400">(tabs)/settings.tsx</code> → <code>/settings</code><br/>
                <code className="text-blue-400">user/[id].tsx</code> → <code>/user/:id</code>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🎨</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/presentation/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>MVVM presentation layer.</strong> Contains screens (Views) and their corresponding
                ViewModels (hooks) that manage UI logic and state.
              </p>
              <div className="text-sm text-slate-500">
                <code className="text-blue-400">screens/</code> - UI components<br/>
                <code className="text-blue-400">viewmodels/</code> - Presentation logic
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🎯</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/domain/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>Business logic and domain models.</strong> Entities define your data structures,
                schemas provide validation.
              </p>
              <div className="text-sm text-slate-500">
                <code className="text-blue-400">entities/</code> - TypeScript interfaces<br/>
                <code className="text-blue-400">schemas/</code> - Zod validation
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">💾</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/data/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>Data access layer.</strong> API clients for remote data, storage for local persistence.
              </p>
              <div className="text-sm text-slate-500">
                <code className="text-blue-400">api/</code> - HTTP requests (Axios)<br/>
                <code className="text-blue-400">storage/</code> - MMKV persistence
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🗄️</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/stores/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>Global state management.</strong> Zustand stores with MMKV persistence for
                app-wide state (theme, language, auth, etc.).
              </p>
              <div className="text-sm text-slate-500">
                Uses Zustand + MMKV for fast, persistent state
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🧩</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/components/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>Reusable UI components.</strong> Shared components that can be used across
                multiple screens.
              </p>
              <div className="text-sm text-slate-500">
                <code className="text-blue-400">ui/</code> - Base components (Button, Card, etc.)<br/>
                <code className="text-blue-400">dev/</code> - Development tools
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🌍</div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">src/i18n/</h3>
              <p className="text-slate-400 text-sm mb-3">
                <strong>Internationalization.</strong> Translations for multiple languages using i18next.
              </p>
              <div className="text-sm text-slate-500">
                Includes Portuguese (pt-BR) and English (en-US) by default
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2>Naming Conventions</h2>

      <h3>Files</h3>
      <ul>
        <li><strong>Components:</strong> PascalCase - <code>Button.tsx</code>, <code>UserCard.tsx</code></li>
        <li><strong>Hooks:</strong> camelCase with "use" prefix - <code>useAuth.ts</code>, <code>useApi.ts</code></li>
        <li><strong>Stores:</strong> camelCase with ".store" suffix - <code>app.store.ts</code></li>
        <li><strong>ViewModels:</strong> camelCase with "use" prefix - <code>useHomeViewModel.ts</code></li>
        <li><strong>Screens:</strong> PascalCase with "Screen" suffix - <code>HomeScreen.tsx</code></li>
        <li><strong>Types:</strong> PascalCase - <code>User</code>, <code>Post</code></li>
      </ul>

      <h3>Folders</h3>
      <ul>
        <li><strong>Lowercase:</strong> <code>components</code>, <code>hooks</code>, <code>stores</code></li>
        <li><strong>Singular:</strong> Prefer singular names - <code>component</code> not <code>components</code> (except when convention dictates)</li>
      </ul>

      <h2>Import Paths</h2>
      <p>The project uses TypeScript path aliases for cleaner imports:</p>

      <CodeBlock language="typescript">
{`// ✅ Good - Using path alias
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/stores/app.store';
import { User } from '@/domain/entities/user';

// ❌ Bad - Relative paths
import { Button } from '../../../components/ui/Button';
import { useAppStore } from '../../stores/app.store';`}
      </CodeBlock>

      <Callout type="info">
        Path aliases are configured in <code>tsconfig.json</code> with <code>@/</code> mapping to <code>src/</code>.
      </Callout>

      <h2>Index Files</h2>
      <p>Each major folder contains an <code>index.ts</code> file for clean exports:</p>

      <CodeBlock language="typescript" title="src/components/ui/index.ts">
{`export { Button } from './Button';
export { Card } from './Card';
export { Input } from './Input';
export { Text } from './Text';`}
      </CodeBlock>

      <p>This allows importing multiple components in one line:</p>

      <CodeBlock language="typescript">
{`import { Button, Card, Text } from '@/components/ui';`}
      </CodeBlock>

      <h2>File Organization Best Practices</h2>

      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Co-locate related files</h4>
          <p className="text-slate-400 text-sm">
            Keep ViewModels close to their Views, schemas near their entities.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ One component per file</h4>
          <p className="text-slate-400 text-sm">
            Each component should have its own file for better maintainability.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use index files</h4>
          <p className="text-slate-400 text-sm">
            Export multiple items from a folder using index.ts files.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Group by feature</h4>
          <p className="text-slate-400 text-sm">
            For larger apps, consider organizing by feature instead of by type.
          </p>
        </div>
      </div>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/architecture"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Learn the Architecture →
          </h3>
          <p className="text-slate-400 text-sm">
            Understand how MVVM structures your code.
          </p>
        </Link>
      </div>
    </div>
  );
}
