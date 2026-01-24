"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function PrebuildPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Understanding Prebuild</h1>
      <p className="lead">
        Learn why prebuild is necessary, when to run it, and how it works with native modules
        in your React Native app.
      </p>

      <h2>What is Prebuild?</h2>
      <p>
        The <code>expo prebuild</code> command generates the native <code>android/</code> and{" "}
        <code>ios/</code> folders for your Expo project. This is essential when using libraries
        that contain native code.
      </p>

      <div className="not-prose my-8 p-6 glass rounded-xl">
        <pre className="text-sm text-slate-300">
{`┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  expo prebuild  │ ──▶ │  Generates      │ ──▶ │  expo run:ios   │
│                 │     │  android/ & ios/│     │  expo run:android
└─────────────────┘     └─────────────────┘     └─────────────────┘`}
        </pre>
      </div>

      <h2>Why Do We Need Prebuild?</h2>
      <p>
        PHL RN Boilerplate uses several libraries that require native code compilation:
      </p>

      <div className="not-prose my-6">
        <table className="w-full text-sm">
          <thead className="bg-slate-800/50 text-slate-300">
            <tr>
              <th className="px-4 py-3 text-left rounded-tl-lg">Library</th>
              <th className="px-4 py-3 text-left rounded-tr-lg">Why It Needs Native Code</th>
            </tr>
          </thead>
          <tbody className="text-slate-400">
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">react-native-mmkv</td>
              <td className="px-4 py-3">High-performance storage using native C++ library</td>
            </tr>
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">react-native-reanimated</td>
              <td className="px-4 py-3">Native animations running on UI thread</td>
            </tr>
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">react-native-gesture-handler</td>
              <td className="px-4 py-3">Native gesture recognition</td>
            </tr>
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">react-native-screens</td>
              <td className="px-4 py-3">Optimized native navigation</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="warning">
        These libraries don't work with <strong>Expo Go</strong> because they contain custom native code
        that needs to be compiled into your app.
      </Callout>

      <h2>Expo Go vs Development Build</h2>

      <div className="not-prose grid md:grid-cols-2 gap-4 my-8">
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-3">Expo Go</h3>
          <div className="space-y-2 text-sm text-slate-400">
            <p>✅ Ready-to-download app</p>
            <p>✅ No build required</p>
            <p>✅ Great for prototyping</p>
            <p>❌ Limited to Expo SDK APIs</p>
            <p>❌ No custom native modules</p>
          </div>
        </div>

        <div className="glass rounded-xl p-6 border-2 border-blue-500/30">
          <h3 className="text-lg font-semibold text-white mb-3">
            Development Build
            <span className="ml-2 text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
              Used by this boilerplate
            </span>
          </h3>
          <div className="space-y-2 text-sm text-slate-400">
            <p>✅ Custom build for your app</p>
            <p>✅ Any native library supported</p>
            <p>✅ Production-ready</p>
            <p>✅ Full flexibility</p>
            <p>⚠️ Requires prebuild</p>
          </div>
        </div>
      </div>

      <h2>When to Run Prebuild</h2>
      <p>You need to run <code>expo prebuild</code> in these situations:</p>

      <div className="not-prose space-y-3 my-6">
        <div className="flex gap-3 items-start glass rounded-lg p-4">
          <div className="shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
            <span className="text-blue-400 text-xs font-bold">1</span>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">First Time Setup</h4>
            <p className="text-slate-400 text-sm">
              When you first clone or create the project.
            </p>
          </div>
        </div>

        <div className="flex gap-3 items-start glass rounded-lg p-4">
          <div className="shrink-0 w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
            <span className="text-purple-400 text-xs font-bold">2</span>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Adding Native Modules</h4>
            <p className="text-slate-400 text-sm">
              After installing a new library that requires native code.
            </p>
          </div>
        </div>

        <div className="flex gap-3 items-start glass rounded-lg p-4">
          <div className="shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <span className="text-green-400 text-xs font-bold">3</span>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Modifying app.json</h4>
            <p className="text-slate-400 text-sm">
              After changing app name, bundle ID, icons, splash screen, etc.
            </p>
          </div>
        </div>

        <div className="flex gap-3 items-start glass rounded-lg p-4">
          <div className="shrink-0 w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center">
            <span className="text-orange-400 text-xs font-bold">4</span>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-1">Upgrading Expo SDK</h4>
            <p className="text-slate-400 text-sm">
              After updating to a new Expo SDK version.
            </p>
          </div>
        </div>
      </div>

      <h2>How to Run Prebuild</h2>

      <h3>Basic Command</h3>
      <CodeBlock language="bash">
{`npx expo prebuild`}
      </CodeBlock>

      <h3>Clean Prebuild</h3>
      <p>If you encounter issues, clean and regenerate the native folders:</p>
      <CodeBlock language="bash">
{`npx expo prebuild --clean`}
      </CodeBlock>

      <Callout type="warning">
        <code>--clean</code> will delete existing <code>android/</code> and <code>ios/</code> folders
        and regenerate them. Any manual changes will be lost.
      </Callout>

      <h3>Platform-Specific Prebuild</h3>
      <p>Generate native code for a specific platform only:</p>
      <CodeBlock language="bash">
{`# Android only
npx expo prebuild --platform android

# iOS only
npx expo prebuild --platform ios`}
      </CodeBlock>

      <h2>What Happens During Prebuild?</h2>

      <div className="not-prose my-8 space-y-4">
        <div className="glass rounded-lg p-4 border-l-4 border-blue-500">
          <h4 className="text-white font-semibold mb-2">1. Reads app.json</h4>
          <p className="text-slate-400 text-sm">
            Expo reads your app configuration (name, bundle ID, icons, permissions, etc.)
          </p>
        </div>

        <div className="glass rounded-lg p-4 border-l-4 border-purple-500">
          <h4 className="text-white font-semibold mb-2">2. Generates Native Projects</h4>
          <p className="text-slate-400 text-sm">
            Creates <code>android/</code> and <code>ios/</code> folders with all necessary native files
          </p>
        </div>

        <div className="glass rounded-lg p-4 border-l-4 border-green-500">
          <h4 className="text-white font-semibold mb-2">3. Links Native Modules</h4>
          <p className="text-slate-400 text-sm">
            Automatically links all native libraries (MMKV, Reanimated, etc.)
          </p>
        </div>

        <div className="glass rounded-lg p-4 border-l-4 border-orange-500">
          <h4 className="text-white font-semibold mb-2">4. Applies Configurations</h4>
          <p className="text-slate-400 text-sm">
            Configures permissions, entitlements, and other native settings
          </p>
        </div>
      </div>

      <h2>Understanding the Output</h2>
      <p>After running prebuild, you'll see:</p>
      <CodeBlock>
{`my-app/
├── android/              # ← Generated Android project
│   ├── app/
│   ├── build.gradle
│   └── ...
├── ios/                  # ← Generated iOS project
│   ├── MyApp/
│   ├── MyApp.xcodeproj
│   └── ...
└── src/                  # Your source code (unchanged)`}
      </CodeBlock>

      <Callout type="info">
        The <code>android/</code> and <code>ios/</code> folders are typically added to{" "}
        <code>.gitignore</code> and regenerated as needed.
      </Callout>

      <h2>Common Issues</h2>

      <h3>Issue: "Command not found: expo"</h3>
      <p>Solution: Install Expo CLI or use npx:</p>
      <CodeBlock language="bash">
{`npm install -g @expo/cli
# or use npx
npx expo prebuild`}
      </CodeBlock>

      <h3>Issue: "Pod install failed"</h3>
      <p>Solution: Clean CocoaPods cache and reinstall:</p>
      <CodeBlock language="bash">
{`cd ios
rm -rf Pods Podfile.lock
pod install --repo-update
cd ..`}
      </CodeBlock>

      <h3>Issue: "Android build failed"</h3>
      <p>Solution: Clean Gradle cache:</p>
      <CodeBlock language="bash">
{`cd android
./gradlew clean
cd ..
npx expo prebuild --clean`}
      </CodeBlock>

      <h2>Best Practices</h2>

      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Run prebuild after cloning</h4>
          <p className="text-slate-400 text-sm">
            Always run <code>npx expo prebuild</code> when setting up the project on a new machine.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use --clean when in doubt</h4>
          <p className="text-slate-400 text-sm">
            If you're having issues, <code>--clean</code> ensures a fresh start.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Add to .gitignore</h4>
          <p className="text-slate-400 text-sm">
            Native folders can be regenerated, so keep them out of version control.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">❌ Don't manually edit native code</h4>
          <p className="text-slate-400 text-sm">
            Prebuild will overwrite manual changes. Use config plugins instead.
          </p>
        </div>
      </div>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/getting-started"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Back to Getting Started →
          </h3>
          <p className="text-slate-400 text-sm">
            Continue with the installation guide.
          </p>
        </Link>
      </div>
    </div>
  );
}
