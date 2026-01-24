"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function AndroidDeploymentPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Play Store Submission</h1>
      <p className="lead">
        Complete guide to submitting your Android app to the Google Play Store.
      </p>

      <h2>Prerequisites</h2>
      <ul>
        <li>Google Play Developer Account ($25 one-time fee)</li>
        <li>App built with EAS Build</li>
        <li>App icons and screenshots ready</li>
        <li>Privacy policy URL</li>
      </ul>

      <h2>Step 1: Create Developer Account</h2>
      <ol>
        <li>Go to <a href="https://play.google.com/console" target="_blank">Google Play Console</a></li>
        <li>Pay $25 registration fee</li>
        <li>Accept Developer Distribution Agreement</li>
        <li>Complete account details</li>
      </ol>

      <h2>Step 2: Create App</h2>
      <ol>
        <li>Click "Create app" in Play Console</li>
        <li>Fill in app details:
          <ul>
            <li><strong>App name:</strong> Your app name</li>
            <li><strong>Default language:</strong> English (US)</li>
            <li><strong>App or game:</strong> Choose appropriate type</li>
            <li><strong>Free or paid:</strong> Select pricing model</li>
          </ul>
        </li>
        <li>Accept declarations</li>
      </ol>

      <h2>Step 3: Store Listing</h2>

      <h3>App Details</h3>
      <ul>
        <li><strong>App name:</strong> Up to 50 characters</li>
        <li><strong>Short description:</strong> Up to 80 characters</li>
        <li><strong>Full description:</strong> Up to 4000 characters</li>
      </ul>

      <CodeBlock>
{`Short description example:
Fast, secure task manager with offline support

Full description example:
Take control of your tasks with our beautiful, intuitive task manager.

Features:
• Create and organize tasks effortlessly
• Set reminders and due dates
• Work offline, sync when connected
• Dark mode support
• Share tasks with your team
• Available in 10+ languages

Privacy focused - your data stays on your device.`}
      </CodeBlock>

      <h3>App Icon</h3>
      <ul>
        <li><strong>Size:</strong> 512 x 512 pixels</li>
        <li><strong>Format:</strong> 32-bit PNG</li>
        <li><strong>Requirements:</strong> No transparency, no rounded corners</li>
      </ul>

      <h3>Feature Graphic</h3>
      <ul>
        <li><strong>Size:</strong> 1024 x 500 pixels</li>
        <li><strong>Format:</strong> JPEG or 24-bit PNG</li>
        <li><strong>Purpose:</strong> Displayed in Play Store featured section</li>
      </ul>

      <h3>Screenshots</h3>
      <p>At least 2 screenshots required, up to 8 allowed:</p>
      <ul>
        <li><strong>Phone:</strong> 16:9 or 9:16 aspect ratio, 320-3840px</li>
        <li><strong>Tablet:</strong> 7-inch and 10-inch (if tablet support)</li>
      </ul>

      <h3>Video (Optional)</h3>
      <p>YouTube video URL showcasing your app.</p>

      <h2>Step 4: Content Rating</h2>
      <ol>
        <li>Click "Content rating" in dashboard</li>
        <li>Fill out questionnaire about app content</li>
        <li>Categories: violence, sexual content, language, etc.</li>
        <li>Receive rating (Everyone, Teen, Mature, etc.)</li>
      </ol>

      <Callout type="warning">
        Content rating is required and determines which users can discover your app.
      </Callout>

      <h2>Step 5: Target Audience</h2>
      <ul>
        <li>Select target age group</li>
        <li>Indicate if app is designed for children</li>
        <li>Specify if ads are shown</li>
      </ul>

      <h2>Step 6: App Category</h2>
      <ul>
        <li><strong>Category:</strong> Primary category (e.g., Productivity)</li>
        <li><strong>Tags:</strong> Up to 5 tags for better discoverability</li>
      </ul>

      <h2>Step 7: Store Settings</h2>

      <h3>Contact Details</h3>
      <ul>
        <li><strong>Website:</strong> Your app's website</li>
        <li><strong>Email:</strong> Support email</li>
        <li><strong>Phone:</strong> Optional support phone</li>
        <li><strong>Privacy Policy:</strong> Required URL</li>
      </ul>

      <h3>External Marketing</h3>
      <p>Opt in or out of promotional campaigns.</p>

      <h2>Step 8: Build & Submit</h2>

      <h3>Build AAB (Android App Bundle)</h3>
      <p>Google Play requires AAB format (not APK) for new apps:</p>

      <CodeBlock language="json" title="eas.json">
{`{
  "build": {
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}`}
      </CodeBlock>

      <CodeBlock language="bash">
{`# Build production AAB
eas build --platform android --profile production

# Wait for build to complete (10-20 minutes)`}
      </CodeBlock>

      <h3>Submit to Play Store</h3>
      <CodeBlock language="bash">
{`# Submit latest build
eas submit --platform android --latest

# Or submit specific build
eas submit --platform android --id <build-id>`}
      </CodeBlock>

      <Callout type="info">
        First submission must be done manually through Play Console. Subsequent updates can use <code>eas submit</code>.
      </Callout>

      <h3>Manual Upload</h3>
      <ol>
        <li>Download AAB from EAS dashboard</li>
        <li>Go to Play Console → Your App → Release → Production</li>
        <li>Create new release</li>
        <li>Upload AAB file</li>
        <li>Fill in release notes</li>
        <li>Review and roll out</li>
      </ol>

      <h2>Step 9: Release Management</h2>

      <h3>Release Tracks</h3>
      <ul>
        <li><strong>Internal Testing:</strong> Up to 100 testers, instant updates</li>
        <li><strong>Closed Testing:</strong> Up to 20,000 testers</li>
        <li><strong>Open Testing:</strong> Public beta, anyone can join</li>
        <li><strong>Production:</strong> Full public release</li>
      </ul>

      <h3>Staged Rollout</h3>
      <p>Release gradually to percentage of users:</p>
      <ul>
        <li>Start with 10-20% of users</li>
        <li>Monitor crashes and ratings</li>
        <li>Gradually increase to 100%</li>
      </ul>

      <h2>Step 10: App Signing</h2>

      <h3>Google Play App Signing (Recommended)</h3>
      <p>Google manages your app signing key:</p>
      <ol>
        <li>Opt in during first release</li>
        <li>Upload upload key certificate (EAS handles this)</li>
        <li>Google signs your app with signing key</li>
      </ol>

      <Callout type="success">
        With Google Play App Signing, you can recover if you lose your upload key!
      </Callout>

      <h2>Common Rejection Reasons</h2>

      <h3>Policy Violations</h3>
      <ul>
        <li>Missing privacy policy</li>
        <li>Requesting unnecessary permissions</li>
        <li>Inappropriate content</li>
        <li>Misleading description or screenshots</li>
      </ul>

      <h3>Technical Issues</h3>
      <ul>
        <li>App crashes on launch</li>
        <li>Missing required features</li>
        <li>Broken links in app</li>
        <li>Poor performance</li>
      </ul>

      <h2>After Approval</h2>

      <h3>Review Time</h3>
      <p>Initial review: 7 days or less. Updates: Usually faster.</p>

      <h3>Monitor Performance</h3>
      <ul>
        <li>Play Console statistics</li>
        <li>Crash reports and ANRs</li>
        <li>User reviews and ratings</li>
        <li>Pre-launch reports (automatic testing)</li>
      </ul>

      <h2>Updating Your App</h2>

      <h3>Increment Version</h3>
      <CodeBlock language="json" title="app.json">
{`{
  "expo": {
    "version": "1.0.1",
    "android": {
      "versionCode": 2
    }
  }
}`}
      </CodeBlock>

      <Callout type="warning">
        <code>versionCode</code> must be higher than previous release!
      </Callout>

      <h3>Release Notes</h3>
      <CodeBlock>
{`Version 1.0.1

Bug fixes:
• Fixed crash on startup
• Improved sync performance
• Fixed dark mode issues

New features:
• Added task sorting options
• Improved offline support`}
      </CodeBlock>

      <h3>Submit Update</h3>
      <CodeBlock language="bash">
{`# Build new version
eas build --platform android --profile production

# Submit update
eas submit --platform android --latest`}
      </CodeBlock>

      <h2>Best Practices</h2>
      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use internal testing</h4>
          <p className="text-slate-400 text-sm">
            Test with internal track before production release
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Staged rollout</h4>
          <p className="text-slate-400 text-sm">
            Start with 10% rollout to catch issues early
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Monitor crash reports</h4>
          <p className="text-slate-400 text-sm">
            Fix crashes quickly to maintain good ratings
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Respond to reviews</h4>
          <p className="text-slate-400 text-sm">
            Engage with users and address concerns
          </p>
        </div>
      </div>

      <h2>Resources</h2>
      <ul>
        <li><a href="https://play.google.com/console" target="_blank">Google Play Console</a></li>
        <li><a href="https://support.google.com/googleplay/android-developer/answer/9859152" target="_blank">Launch Checklist</a></li>
        <li><a href="https://play.google.com/about/developer-content-policy/" target="_blank">Developer Policy Center</a></li>
      </ul>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link href="/docs/deployment/ios" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            App Store Submission →
          </h3>
          <p className="text-slate-400 text-sm">Submit your iOS app</p>
        </Link>
        <Link href="/docs/deployment/eas" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            EAS Build →
          </h3>
          <p className="text-slate-400 text-sm">Learn more about EAS Build</p>
        </Link>
      </div>
    </div>
  );
}
