"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function iOSDeploymentPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>App Store Submission</h1>
      <p className="lead">
        Complete guide to submitting your iOS app to the Apple App Store.
      </p>

      <h2>Prerequisites</h2>
      <ul>
        <li>Apple Developer Account ($99/year)</li>
        <li>macOS computer (for first-time setup)</li>
        <li>App built with EAS Build</li>
        <li>App icons and screenshots ready</li>
      </ul>

      <h2>Step 1: App Store Connect Setup</h2>
      
      <h3>Create App</h3>
      <ol>
        <li>Go to <a href="https://appstoreconnect.apple.com" target="_blank">App Store Connect</a></li>
        <li>Click "My Apps" → "+" → "New App"</li>
        <li>Fill in app information:
          <ul>
            <li><strong>Platform:</strong> iOS</li>
            <li><strong>Name:</strong> Your app name (max 30 chars)</li>
            <li><strong>Primary Language:</strong> English</li>
            <li><strong>Bundle ID:</strong> Select from dropdown (must match app.json)</li>
            <li><strong>SKU:</strong> Unique identifier (e.g., yourapp-ios-001)</li>
          </ul>
        </li>
      </ol>

      <h2>Step 2: App Information</h2>

      <h3>General Information</h3>
      <ul>
        <li><strong>Subtitle:</strong> Short description (30 chars)</li>
        <li><strong>Category:</strong> Primary and secondary</li>
        <li><strong>Content Rights:</strong> Who owns the content</li>
      </ul>

      <h3>Privacy Policy</h3>
      <p>Required URL to your privacy policy. Example:</p>
      <CodeBlock>
{`https://yourapp.com/privacy-policy`}
      </CodeBlock>

      <Callout type="warning">
        Apple requires a privacy policy. You can use services like <a href="https://www.privacypolicies.com" target="_blank">PrivacyPolicies.com</a> to generate one.
      </Callout>

      <h3>Age Rating</h3>
      <p>Answer questions about your app's content to determine age rating.</p>

      <h2>Step 3: Pricing and Availability</h2>
      <ul>
        <li><strong>Price:</strong> Free or paid</li>
        <li><strong>Availability:</strong> All territories or specific countries</li>
        <li><strong>Pre-Order:</strong> Optional</li>
      </ul>

      <h2>Step 4: App Preview and Screenshots</h2>

      <h3>Required Screenshot Sizes</h3>
      <ul>
        <li><strong>6.5" Display (iPhone 14 Pro Max):</strong> 1290 x 2796 pixels</li>
        <li><strong>5.5" Display (iPhone 8 Plus):</strong> 1242 x 2208 pixels</li>
        <li><strong>12.9" iPad Pro:</strong> 2048 x 2732 pixels (if iPad support)</li>
      </ul>

      <h3>Generate Screenshots</h3>
      <CodeBlock language="bash">
{`# Using Expo
npx expo prebuild

# Open in Xcode
open ios/YourApp.xcworkspace

# Run on simulator and capture screenshots`}
      </CodeBlock>

      <p>Or use tools like <a href="https://www.screenshotone.com" target="_blank">ScreenshotOne</a> or <a href="https://previewed.app" target="_blank">Previewed</a>.</p>

      <h3>App Preview Video (Optional)</h3>
      <p>30-second video showcasing your app (recommended but not required).</p>

      <h2>Step 5: Version Information</h2>

      <h3>What to Provide</h3>
      <ul>
        <li><strong>Promotional Text:</strong> 170 chars, updatable without new version</li>
        <li><strong>Description:</strong> 4000 chars, full app description</li>
        <li><strong>Keywords:</strong> 100 chars, comma-separated (affects search)</li>
        <li><strong>Support URL:</strong> Where users can get help</li>
        <li><strong>Marketing URL:</strong> Your app's website (optional)</li>
      </ul>

      <h3>What's New in This Version</h3>
      <CodeBlock>
{`Version 1.0.0

Initial release featuring:
• Beautiful, intuitive interface
• Fast and reliable performance
• Dark mode support
• Offline functionality`}
      </CodeBlock>

      <h2>Step 6: Build & Submit</h2>

      <h3>Build for App Store</h3>
      <CodeBlock language="bash">
{`# Build production version
eas build --platform ios --profile production

# Wait for build to complete (10-30 minutes)
# Build will be automatically uploaded to App Store Connect`}
      </CodeBlock>

      <Callout type="info">
        EAS Build automatically uploads to App Store Connect if credentials are properly configured.
      </Callout>

      <h3>Or Submit Manually</h3>
      <CodeBlock language="bash">
{`# Submit latest build
eas submit --platform ios --latest

# Or submit specific build
eas submit --platform ios --id <build-id>`}
      </CodeBlock>

      <h2>Step 7: Test Flight (Optional)</h2>
      <p>Test your app before releasing:</p>

      <ol>
        <li>Build with <code>--profile preview</code></li>
        <li>Go to App Store Connect → TestFlight</li>
        <li>Add internal testers (up to 100)</li>
        <li>Share test link or add by email</li>
        <li>For external testing (up to 10,000 testers):
          <ul>
            <li>Submit for Beta App Review</li>
            <li>Wait for approval (24-48 hours)</li>
          </ul>
        </li>
      </ol>

      <h2>Step 8: Submit for Review</h2>

      <h3>Export Compliance</h3>
      <p>Answer questions about encryption:</p>
      <ul>
        <li>Most apps: "No" (uses only standard HTTPS)</li>
        <li>If custom encryption: Additional documentation required</li>
      </ul>

      <h3>Advertising Identifier (IDFA)</h3>
      <p>If you use analytics or ads, check applicable boxes.</p>

      <h3>Content Rights</h3>
      <p>Confirm you have rights to all content in the app.</p>

      <h3>Submit!</h3>
      <p>Click "Submit for Review" button.</p>

      <Callout type="success">
        Review typically takes 1-2 days. You'll receive email updates on status.
      </Callout>

      <h2>Common Rejection Reasons</h2>

      <h3>Guideline 2.1 - App Completeness</h3>
      <ul>
        <li>App crashes on launch</li>
        <li>Missing features described in metadata</li>
        <li>Login required but no demo account provided</li>
      </ul>

      <h3>Guideline 4.0 - Design</h3>
      <ul>
        <li>UI looks unfinished</li>
        <li>Poor user experience</li>
        <li>App is just a website wrapper</li>
      </ul>

      <h3>Guideline 5.1 - Privacy</h3>
      <ul>
        <li>Missing privacy policy</li>
        <li>Requesting unnecessary permissions</li>
        <li>Not explaining permission requests</li>
      </ul>

      <h2>After Approval</h2>

      <h3>Release Options</h3>
      <ul>
        <li><strong>Automatic:</strong> Released as soon as approved</li>
        <li><strong>Manual:</strong> You choose when to release</li>
        <li><strong>Phased:</strong> Gradual rollout over 7 days</li>
      </ul>

      <h3>Monitor Performance</h3>
      <ul>
        <li>App Store Connect Analytics</li>
        <li>Crash reports</li>
        <li>User reviews and ratings</li>
      </ul>

      <h2>Updating Your App</h2>

      <h3>Increment Version</h3>
      <CodeBlock language="json" title="app.json">
{`{
  "expo": {
    "version": "1.0.1",
    "ios": {
      "buildNumber": "2"
    }
  }
}`}
      </CodeBlock>

      <h3>Submit Update</h3>
      <CodeBlock language="bash">
{`# Build new version
eas build --platform ios --profile production

# Wait for build, then submit
eas submit --platform ios --latest`}
      </CodeBlock>

      <h2>Best Practices</h2>
      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Provide demo account</h4>
          <p className="text-slate-400 text-sm">
            If login required, include test credentials in review notes
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ High-quality screenshots</h4>
          <p className="text-slate-400 text-sm">
            Use professional screenshots with captions
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Detailed description</h4>
          <p className="text-slate-400 text-sm">
            Explain all features clearly
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Test thoroughly</h4>
          <p className="text-slate-400 text-sm">
            Use TestFlight before submitting
          </p>
        </div>
      </div>

      <h2>Resources</h2>
      <ul>
        <li><a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank">App Store Review Guidelines</a></li>
        <li><a href="https://developer.apple.com/design/human-interface-guidelines/" target="_blank">Human Interface Guidelines</a></li>
        <li><a href="https://appstoreconnect.apple.com" target="_blank">App Store Connect</a></li>
      </ul>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link href="/docs/deployment/android" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            Play Store Submission →
          </h3>
          <p className="text-slate-400 text-sm">Submit your Android app</p>
        </Link>
        <Link href="/docs/deployment/eas" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            EAS Build →
          </h3>
          <p className="text-slate-400 text-sm">Learn more about EAS Build</p>
        </Link>
      </div>
    </div>
  );
}
