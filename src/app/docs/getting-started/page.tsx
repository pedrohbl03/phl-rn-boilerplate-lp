"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function GettingStartedPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Getting Started</h1>
      <p className="lead">
        Get up and running with PHL RN Boilerplate in minutes. This guide will walk you through
        installation, setup, and running your first app.
      </p>

      <h2>Prerequisites</h2>
      <p>Before you begin, make sure you have the following installed:</p>
      <ul>
        <li><strong>Node.js 18+</strong> - Download from <a href="https://nodejs.org" target="_blank">nodejs.org</a></li>
        <li><strong>Yarn or npm</strong> - Package manager</li>
        <li><strong>Git</strong> - Version control</li>
        <li><strong>Watchman</strong> (macOS) - <code>brew install watchman</code></li>
      </ul>

      <h3>Platform-Specific Requirements</h3>
      
      <h4>For iOS Development (macOS only)</h4>
      <ul>
        <li>Xcode 14+ from the Mac App Store</li>
        <li>Xcode Command Line Tools: <code>xcode-select --install</code></li>
        <li>CocoaPods: <code>sudo gem install cocoapods</code></li>
      </ul>

      <h4>For Android Development</h4>
      <ul>
        <li>Android Studio with Android SDK</li>
        <li>JDK 17+</li>
        <li>Android Emulator or physical device</li>
      </ul>

      <Callout type="info">
        Check the <a href="https://docs.expo.dev/get-started/installation/" target="_blank">Expo documentation</a> for detailed environment setup.
      </Callout>

      <h2>Installation</h2>
      
      <h3>Option 1: Using npx (Recommended)</h3>
      <p>The fastest way to create a new project:</p>
      <CodeBlock language="bash">
{`npx create-expo-app my-app -t phl-rn-boilerplate
cd my-app`}
      </CodeBlock>

      <h3>Option 2: Clone Repository</h3>
      <p>Clone the repository directly:</p>
      <CodeBlock language="bash">
{`git clone https://github.com/pedrohbl03/phl-rn-boilerplate.git my-app
cd my-app
yarn install`}
      </CodeBlock>

      <h2>Configuration</h2>

      <h3>Environment Variables</h3>
      <p>Copy the example environment file and update with your values:</p>
      <CodeBlock language="bash">
{`cp .env.example .env`}
      </CodeBlock>

      <p>Edit <code>.env</code> with your configuration:</p>
      <CodeBlock language="bash" title=".env">
{`# API Configuration
API_URL=https://api.example.com

# App Configuration
APP_NAME=MyApp
APP_VERSION=1.0.0`}
      </CodeBlock>

      <h3>Prebuild Native Projects</h3>
      <p>
        Since this boilerplate uses native modules (MMKV, Reanimated, etc.), you need to generate
        the native <code>android/</code> and <code>ios/</code> folders:
      </p>
      <CodeBlock language="bash">
{`npx expo prebuild`}
      </CodeBlock>

      <Callout type="warning" title="Important">
        You must run <code>npx expo prebuild</code> before running the app for the first time, or after adding new native dependencies.
      </Callout>

      <p>Learn more about prebuild in the <Link href="/docs/prebuild">Prebuild Guide</Link>.</p>

      <h2>Running the App</h2>

      <h3>Start Metro Bundler</h3>
      <CodeBlock language="bash">
{`yarn start`}
      </CodeBlock>

      <h3>Run on iOS</h3>
      <CodeBlock language="bash">
{`yarn ios`}
      </CodeBlock>

      <h3>Run on Android</h3>
      <CodeBlock language="bash">
{`yarn android`}
      </CodeBlock>

      <h3>Run on Web</h3>
      <CodeBlock language="bash">
{`yarn web`}
      </CodeBlock>

      <Callout type="success">
        🎉 Congratulations! Your app should now be running on your device or emulator.
      </Callout>

      <h2>Project Structure</h2>
      <p>Here's what you'll find in your new project:</p>
      <CodeBlock>
{`my-app/
├── src/
│   ├── app/              # Expo Router pages
│   ├── components/       # Reusable components
│   ├── core/             # App configuration
│   ├── data/             # Data layer (API, storage)
│   ├── domain/           # Business logic (entities, schemas)
│   ├── hooks/            # Custom React hooks
│   ├── i18n/             # Translations
│   ├── presentation/     # Screens & ViewModels
│   ├── providers/        # Context providers
│   ├── stores/           # Zustand stores
│   └── styles/           # Global styles
├── assets/               # Images, fonts
├── .env                  # Environment variables
├── app.json              # Expo configuration
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript config`}
      </CodeBlock>

      <p>Learn more about the <Link href="/docs/project-structure">Project Structure</Link>.</p>

      <h2>Development Workflow</h2>

      <h3>Hot Reload</h3>
      <p>
        The app supports Fast Refresh. Save any file and your changes will appear instantly without
        losing component state.
      </p>

      <h3>Debugging</h3>
      <p>Press <kbd>j</kbd> in the terminal to open the Chrome DevTools debugger.</p>

      <h3>Performance Monitor</h3>
      <p>Shake your device or press <kbd>Cmd+D</kbd> (iOS) / <kbd>Cmd+M</kbd> (Android) to open the developer menu.</p>

      <Callout type="info" title="Debug FAB">
        The boilerplate includes a floating debug button (visible in development mode) for quick access to dev tools.
      </Callout>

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
            Understand the MVVM pattern and how the project is organized.
          </p>
        </Link>

        <Link
          href="/docs/guides/first-screen"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Create Your First Screen →
          </h3>
          <p className="text-slate-400 text-sm">
            Follow a step-by-step guide to build a complete feature.
          </p>
        </Link>
      </div>
    </div>
  );
}
