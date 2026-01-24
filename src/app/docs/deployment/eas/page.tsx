"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function EASBuildPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>EAS Build</h1>
      <p className="lead">
        Everything you need to know about Expo Application Services (EAS) Build.
      </p>

      <h2>What is EAS Build?</h2>
      <p>
        EAS Build is a cloud build service from Expo that compiles your React Native app for iOS and Android.
        It replaces the deprecated <code>expo build</code> command.
      </p>

      <h2>Installation</h2>
      <CodeBlock language="bash">
{`# Install EAS CLI globally
npm install -g eas-cli

# Login to your Expo account
eas login

# Initialize EAS in your project
eas build:configure`}
      </CodeBlock>

      <h2>Build Profiles</h2>
      <p>Configure different build types in <code>eas.json</code>:</p>

      <CodeBlock language="json" title="eas.json">
{`{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  }
}`}
      </CodeBlock>

      <h3>Development Profile</h3>
      <ul>
        <li>For local development with Expo Dev Client</li>
        <li>Includes debugging tools</li>
        <li>Fast iteration</li>
      </ul>

      <h3>Preview Profile</h3>
      <ul>
        <li>Internal testing builds</li>
        <li>TestFlight or APK distribution</li>
        <li>Production-like environment</li>
      </ul>

      <h3>Production Profile</h3>
      <ul>
        <li>App Store / Play Store releases</li>
        <li>Optimized and minified</li>
        <li>No debugging tools</li>
      </ul>

      <h2>Build Configuration</h2>

      <h3>iOS Configuration</h3>
      <CodeBlock language="json">
{`{
  "build": {
    "production": {
      "ios": {
        "buildConfiguration": "Release",
        "scheme": "YourApp",
        "simulator": false
      }
    }
  }
}`}
      </CodeBlock>

      <h3>Android Configuration</h3>
      <CodeBlock language="json">
{`{
  "build": {
    "production": {
      "android": {
        "buildType": "apk", // or "app-bundle"
        "gradleCommand": ":app:assembleRelease"
      }
    }
  }
}`}
      </CodeBlock>

      <h2>Credentials Management</h2>
      
      <h3>iOS Credentials</h3>
      <p>EAS can manage your certificates automatically:</p>
      <CodeBlock language="bash">
{`# Let EAS handle certificates
eas build --platform ios

# Or use your own
eas credentials`}
      </CodeBlock>

      <h3>Android Keystore</h3>
      <CodeBlock language="bash">
{`# Generate new keystore (EAS does this automatically)
eas build --platform android

# Use existing keystore
eas credentials`}
      </CodeBlock>

      <Callout type="warning">
        Keep your keystores secure! Losing your Android keystore means you can't update your app.
      </Callout>

      <h2>Environment Variables</h2>

      <h3>In eas.json</h3>
      <CodeBlock language="json">
{`{
  "build": {
    "production": {
      "env": {
        "EXPO_PUBLIC_API_URL": "https://api.production.com",
        "EXPO_PUBLIC_ANALYTICS_KEY": "prod-key-123"
      }
    },
    "preview": {
      "env": {
        "EXPO_PUBLIC_API_URL": "https://api.staging.com",
        "EXPO_PUBLIC_ANALYTICS_KEY": "staging-key-456"
      }
    }
  }
}`}
      </CodeBlock>

      <h3>Using Secrets</h3>
      <CodeBlock language="bash">
{`# Set secret
eas secret:create --scope project --name API_KEY --value "your-secret-key"

# List secrets
eas secret:list

# Delete secret
eas secret:delete --name API_KEY`}
      </CodeBlock>

      <CodeBlock language="json">
{`{
  "build": {
    "production": {
      "env": {
        "API_KEY": "$API_KEY" // References secret
      }
    }
  }
}`}
      </CodeBlock>

      <h2>Build Commands</h2>

      <h3>Start a Build</h3>
      <CodeBlock language="bash">
{`# Build for specific platform and profile
eas build --platform ios --profile production

# Build both platforms
eas build --platform all --profile production

# Non-interactive build (for CI/CD)
eas build --platform ios --non-interactive

# Auto-submit after build
eas build --platform ios --auto-submit`}
      </CodeBlock>

      <h3>Monitor Builds</h3>
      <CodeBlock language="bash">
{`# List recent builds
eas build:list

# View specific build
eas build:view <build-id>

# Cancel build
eas build:cancel <build-id>`}
      </CodeBlock>

      <h2>Build Caching</h2>
      <p>Speed up builds with caching:</p>

      <CodeBlock language="json">
{`{
  "build": {
    "production": {
      "cache": {
        "key": "production-cache",
        "paths": [
          "node_modules",
          ".expo"
        ]
      }
    }
  }
}`}
      </CodeBlock>

      <CodeBlock language="bash">
{`# Clear build cache
eas build --clear-cache`}
      </CodeBlock>

      <h2>Custom Build Lifecycle</h2>

      <h3>Pre-build Hook</h3>
      <CodeBlock language="json" title="eas.json">
{`{
  "build": {
    "production": {
      "prebuildCommand": "npm run generate-assets"
    }
  }
}`}
      </CodeBlock>

      <h3>Post-build Hook</h3>
      <CodeBlock language="json">
{`{
  "build": {
    "production": {
      "postbuildCommand": "npm run upload-sourcemaps"
    }
  }
}`}
      </CodeBlock>

      <h2>Local Builds</h2>
      <p>Build locally instead of in the cloud:</p>

      <CodeBlock language="bash">
{`# Build locally
eas build --platform ios --local

# Requires Xcode (iOS) or Android Studio (Android)`}
      </CodeBlock>

      <h2>Build Optimization</h2>

      <h3>Reduce Bundle Size</h3>
      <CodeBlock language="json" title="metro.config.js">
{`module.exports = {
  transformer: {
    minifierConfig: {
      compress: {
        drop_console: true, // Remove console.logs in production
      },
    },
  },
};`}
      </CodeBlock>

      <h3>Asset Optimization</h3>
      <ul>
        <li>Use WebP images for better compression</li>
        <li>Remove unused fonts and icons</li>
        <li>Enable Hermes for Android (enabled by default)</li>
      </ul>

      <h2>CI/CD Integration</h2>

      <h3>GitHub Actions</h3>
      <CodeBlock language="yaml" title=".github/workflows/eas-build.yml">
{`name: EAS Build
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: \${{ secrets.EXPO_TOKEN }}
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: eas build --platform all --non-interactive --no-wait`}
      </CodeBlock>

      <h2>Troubleshooting</h2>

      <h3>Build Fails</h3>
      <CodeBlock language="bash">
{`# View detailed logs
eas build:view <build-id>

# Common fixes:
# 1. Clear cache
eas build --clear-cache

# 2. Update EAS CLI
npm install -g eas-cli@latest

# 3. Check credentials
eas credentials

# 4. Validate configuration
npx expo-doctor`}
      </CodeBlock>

      <h3>iOS Certificate Issues</h3>
      <ul>
        <li>Revoke and regenerate certificates via <code>eas credentials</code></li>
        <li>Ensure Bundle ID matches in App Store Connect</li>
        <li>Check Apple Developer account permissions</li>
      </ul>

      <h3>Android Keystore Issues</h3>
      <ul>
        <li>Verify keystore credentials are correct</li>
        <li>Ensure package name is unique</li>
        <li>Check Google Play Console access</li>
      </ul>

      <h2>Best Practices</h2>
      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use build profiles</h4>
          <p className="text-slate-400 text-sm">
            Separate development, preview, and production configurations
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Store secrets securely</h4>
          <p className="text-slate-400 text-sm">
            Use <code>eas secret</code> for API keys and tokens
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Enable caching</h4>
          <p className="text-slate-400 text-sm">
            Speed up builds with dependency caching
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Test preview builds</h4>
          <p className="text-slate-400 text-sm">
            Always test with preview builds before production
          </p>
        </div>
      </div>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link href="/docs/deployment/ios" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            App Store Submission →
          </h3>
          <p className="text-slate-400 text-sm">Submit your iOS app</p>
        </Link>
        <Link href="/docs/deployment/android" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            Play Store Submission →
          </h3>
          <p className="text-slate-400 text-sm">Submit your Android app</p>
        </Link>
      </div>
    </div>
  );
}
