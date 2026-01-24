"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function DeploymentPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Build for Production</h1>
      <p className="lead">
        Deploy your React Native app to iOS App Store and Google Play Store using Expo EAS.
      </p>

      <h2>Prerequisites</h2>
      <ul>
        <li>Expo account (create at <a href="https://expo.dev" target="_blank">expo.dev</a>)</li>
        <li>Apple Developer account ($99/year) for iOS</li>
        <li>Google Play Developer account ($25 one-time) for Android</li>
        <li>EAS CLI installed: <code>npm install -g eas-cli</code></li>
      </ul>

      <h2>Configure EAS</h2>
      
      <h3>1. Login to EAS</h3>
      <CodeBlock language="bash">
{`eas login`}
      </CodeBlock>

      <h3>2. Configure Project</h3>
      <CodeBlock language="bash">
{`eas build:configure`}
      </CodeBlock>

      <p>This creates <code>eas.json</code>:</p>

      <CodeBlock language="json" title="eas.json">
{`{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview"
    },
    "production": {
      "channel": "production"
    }
  },
  "submit": {
    "production": {}
  }
}`}
      </CodeBlock>

      <h2>App Configuration</h2>
      
      <h3>Update app.json</h3>
      <CodeBlock language="json" title="app.json">
{`{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "assetBundlePatterns": ["**/*"],
    "ios": {
      "bundleIdentifier": "com.yourcompany.yourapp",
      "buildNumber": "1",
      "supportsTablet": true
    },
    "android": {
      "package": "com.yourcompany.yourapp",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    },
    "plugins": [
      "expo-router",
      "expo-font"
    ],
    "extra": {
      "eas": {
        "projectId": "your-project-id"
      }
    }
  }
}`}
      </CodeBlock>

      <Callout type="warning">
        Make sure to update <code>bundleIdentifier</code> (iOS) and <code>package</code> (Android) to your own unique identifiers!
      </Callout>

      <h2>Environment Variables</h2>
      <p>For API keys and secrets:</p>

      <CodeBlock language="bash" title=".env.production">
{`EXPO_PUBLIC_API_URL=https://api.yourapp.com
EXPO_PUBLIC_ANALYTICS_KEY=your-key-here`}
      </CodeBlock>

      <CodeBlock language="json" title="eas.json">
{`{
  "build": {
    "production": {
      "env": {
        "EXPO_PUBLIC_API_URL": "https://api.yourapp.com"
      }
    }
  }
}`}
      </CodeBlock>

      <h2>Build Commands</h2>
      
      <h3>iOS Build</h3>
      <CodeBlock language="bash">
{`# Development build (simulator)
eas build --platform ios --profile development

# Preview build (TestFlight)
eas build --platform ios --profile preview

# Production build (App Store)
eas build --platform ios --profile production`}
      </CodeBlock>

      <h3>Android Build</h3>
      <CodeBlock language="bash">
{`# Development build
eas build --platform android --profile development

# Preview build (internal testing)
eas build --platform android --profile preview

# Production build (Play Store)
eas build --platform android --profile production`}
      </CodeBlock>

      <h3>Build Both Platforms</h3>
      <CodeBlock language="bash">
{`eas build --platform all --profile production`}
      </CodeBlock>

      <h2>App Assets</h2>
      
      <h3>Required Assets</h3>
      <ul>
        <li><strong>Icon:</strong> 1024x1024px (icon.png)</li>
        <li><strong>Splash Screen:</strong> 1242x2436px (splash.png)</li>
        <li><strong>Adaptive Icon (Android):</strong> 1024x1024px (adaptive-icon.png)</li>
      </ul>

      <h3>Generate Assets</h3>
      <CodeBlock language="bash">
{`npx expo-generate-icons`}
      </CodeBlock>

      <h2>Testing Builds</h2>
      
      <h3>Internal Testing (iOS)</h3>
      <ol>
        <li>Build with <code>--profile preview</code></li>
        <li>Install TestFlight app on your iPhone</li>
        <li>Scan QR code from EAS build page</li>
      </ol>

      <h3>Internal Testing (Android)</h3>
      <ol>
        <li>Build with <code>--profile preview</code></li>
        <li>Download APK from EAS build page</li>
        <li>Install on Android device</li>
      </ol>

      <h2>Submit to Stores</h2>
      
      <h3>Submit to App Store</h3>
      <CodeBlock language="bash">
{`eas submit --platform ios --latest`}
      </CodeBlock>

      <h3>Submit to Play Store</h3>
      <CodeBlock language="bash">
{`eas submit --platform android --latest`}
      </CodeBlock>

      <Callout type="info">
        First submission must be done manually through App Store Connect and Google Play Console. Subsequent updates can use <code>eas submit</code>.
      </Callout>

      <h2>Over-the-Air (OTA) Updates</h2>
      <p>Push updates without rebuilding:</p>

      <CodeBlock language="bash">
{`# Publish update
eas update --branch production --message "Bug fixes"

# Check update status
eas update:list --branch production`}
      </CodeBlock>

      <h2>Version Management</h2>
      
      <h3>Increment Version</h3>
      <p>Update in <code>app.json</code>:</p>
      <CodeBlock language="json">
{`{
  "expo": {
    "version": "1.0.1",
    "ios": {
      "buildNumber": "2"
    },
    "android": {
      "versionCode": 2
    }
  }
}`}
      </CodeBlock>

      <h2>Automated Builds</h2>
      <p>Automate with GitHub Actions:</p>

      <CodeBlock language="yaml" title=".github/workflows/build.yml">
{`name: EAS Build

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Setup Expo
        uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          eas-version: latest
          token: \${{ secrets.EXPO_TOKEN }}
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build on EAS
        run: eas build --platform all --non-interactive --no-wait`}
      </CodeBlock>

      <h2>Troubleshooting</h2>
      
      <h3>Build Failed</h3>
      <ul>
        <li>Check build logs in EAS dashboard</li>
        <li>Verify all required credentials are set</li>
        <li>Ensure <code>bundleIdentifier</code>/<code>package</code> are unique</li>
      </ul>

      <h3>Common Issues</h3>
      <CodeBlock language="bash">
{`# Clear build cache
eas build --clear-cache

# View build logs
eas build:view <build-id>

# List all builds
eas build:list`}
      </CodeBlock>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link href="/docs/deployment/eas" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            EAS Build Guide →
          </h3>
          <p className="text-slate-400 text-sm">Deep dive into EAS Build configuration</p>
        </Link>
        <Link href="/docs/deployment/ios" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            App Store Submission →
          </h3>
          <p className="text-slate-400 text-sm">Complete iOS submission guide</p>
        </Link>
        <Link href="/docs/deployment/android" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            Play Store Submission →
          </h3>
          <p className="text-slate-400 text-sm">Complete Android submission guide</p>
        </Link>
      </div>
    </div>
  );
}
