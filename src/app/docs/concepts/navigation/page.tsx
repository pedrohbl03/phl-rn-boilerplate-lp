"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function NavigationConceptPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Navigation with Expo Router</h1>
      <p className="lead">
        PHL RN Boilerplate uses Expo Router for file-based navigation, providing a powerful
        and intuitive routing system similar to Next.js.
      </p>

      <h2>File-Based Routing</h2>
      <p>
        Every file in the <code>src/app/</code> directory automatically becomes a route.
        No need to manually configure routes!
      </p>

      <CodeBlock>
{`src/app/
├── _layout.tsx           # Root layout
├── index.tsx             # / (home)
├── about.tsx             # /about
├── profile.tsx           # /profile
└── user/
    └── [id].tsx          # /user/:id (dynamic)`}
      </CodeBlock>

      <h2>Basic Navigation</h2>
      
      <h3>Using Link Component</h3>
      <CodeBlock language="typescript">
{`import { Link } from 'expo-router';

function HomeScreen() {
  return (
    <Link href="/profile">
      Go to Profile
    </Link>
  );
}`}
      </CodeBlock>

      <h3>Using Router Hooks</h3>
      <CodeBlock language="typescript">
{`import { router } from 'expo-router';

function MyComponent() {
  const handleNavigate = () => {
    router.push('/profile');
  };

  return (
    <Button onPress={handleNavigate}>
      Go to Profile
    </Button>
  );
}`}
      </CodeBlock>

      <h2>Navigation Methods</h2>

      <div className="not-prose my-6">
        <table className="w-full text-sm">
          <thead className="bg-slate-800/50 text-slate-300">
            <tr>
              <th className="px-4 py-3 text-left rounded-tl-lg">Method</th>
              <th className="px-4 py-3 text-left rounded-tr-lg">Description</th>
            </tr>
          </thead>
          <tbody className="text-slate-400">
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">router.push()</td>
              <td className="px-4 py-3">Navigate to a new screen (adds to history)</td>
            </tr>
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">router.replace()</td>
              <td className="px-4 py-3">Replace current screen (no history)</td>
            </tr>
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">router.back()</td>
              <td className="px-4 py-3">Go back to previous screen</td>
            </tr>
            <tr className="border-t border-slate-800/50">
              <td className="px-4 py-3 font-mono text-blue-400">router.canGoBack()</td>
              <td className="px-4 py-3">Check if can go back</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Dynamic Routes</h2>
      <p>Create dynamic routes using square brackets in the filename:</p>

      <CodeBlock language="typescript" title="src/app/user/[id].tsx">
{`import { useLocalSearchParams } from 'expo-router';

export default function UserScreen() {
  const { id } = useLocalSearchParams();
  
  return (
    <View>
      <Text>User ID: {id}</Text>
    </View>
  );
}

// Navigate: router.push('/user/123')
// Params: id = "123"`}
      </CodeBlock>

      <h2>Route Groups</h2>
      <p>
        Organize routes without affecting the URL structure using parentheses:
      </p>

      <CodeBlock>
{`src/app/
├── (tabs)/              # Group: doesn't appear in URL
│   ├── _layout.tsx      # Tabs layout
│   ├── index.tsx        # /
│   └── settings.tsx     # /settings
└── (auth)/              # Another group
    ├── login.tsx        # /login
    └── register.tsx     # /register`}
      </CodeBlock>

      <Callout type="info">
        Route groups are perfect for organizing related screens while keeping URLs clean.
      </Callout>

      <h2>Layouts</h2>
      <p>
        Layouts wrap child routes and persist across navigation:
      </p>

      <CodeBlock language="typescript" title="src/app/(tabs)/_layout.tsx">
{`import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <SettingsIcon color={color} />,
        }}
      />
    </Tabs>
  );
}`}
      </CodeBlock>

      <h2>Passing Parameters</h2>

      <h3>URL Parameters</h3>
      <CodeBlock language="typescript">
{`// Navigate with params
router.push({
  pathname: '/user/[id]',
  params: { id: '123', name: 'John' }
});

// In the target screen
const { id, name } = useLocalSearchParams();
// id = "123", name = "John"`}
      </CodeBlock>

      <h3>Query Parameters</h3>
      <CodeBlock language="typescript">
{`// Navigate with query params
router.push('/search?q=react&sort=recent');

// In the target screen
const { q, sort } = useLocalSearchParams();
// q = "react", sort = "recent"`}
      </CodeBlock>

      <h2>Navigation Options</h2>
      <p>Customize screen options in the route file:</p>

      <CodeBlock language="typescript" title="src/app/profile.tsx">
{`import { Stack } from 'expo-router';

export default function ProfileScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'My Profile',
          headerShown: true,
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#fff',
        }}
      />
      <View>
        {/* Screen content */}
      </View>
    </>
  );
}`}
      </CodeBlock>

      <h2>Deep Linking</h2>
      <p>
        Expo Router automatically supports deep linking. Configure your app scheme in <code>app.json</code>:
      </p>

      <CodeBlock language="json" title="app.json">
{`{
  "expo": {
    "scheme": "myapp",
    "ios": {
      "bundleIdentifier": "com.mycompany.myapp"
    },
    "android": {
      "package": "com.mycompany.myapp"
    }
  }
}`}
      </CodeBlock>

      <p>Now users can open your app with URLs:</p>
      <ul>
        <li><code>myapp://</code> → Home screen</li>
        <li><code>myapp://profile</code> → Profile screen</li>
        <li><code>myapp://user/123</code> → User screen with id=123</li>
      </ul>

      <h2>Navigation in ViewModels</h2>
      <p>
        Following the MVVM pattern, handle navigation in ViewModels:
      </p>

      <CodeBlock language="typescript" title="src/presentation/viewmodels/useProfileViewModel.ts">
{`import { useCallback } from 'react';
import { router } from 'expo-router';

export function useProfileViewModel() {
  const handleEditProfile = useCallback(() => {
    router.push('/edit-profile');
  }, []);

  const handleLogout = useCallback(() => {
    // Clear auth state
    router.replace('/login');
  }, []);

  return {
    handleEditProfile,
    handleLogout,
  };
}`}
      </CodeBlock>

      <Callout type="success">
        Keep navigation logic in ViewModels to maintain separation of concerns.
      </Callout>

      <h2>Common Patterns</h2>

      <h3>Protected Routes</h3>
      <CodeBlock language="typescript">
{`import { useAuth } from '@/hooks/useAuth';
import { Redirect } from 'expo-router';

export default function ProtectedScreen() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }
  
  return <View>{/* Protected content */}</View>;
}`}
      </CodeBlock>

      <h3>Modal Routes</h3>
      <CodeBlock language="typescript" title="src/app/_layout.tsx">
{`import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="modal"
        options={{
          presentation: 'modal',
          headerTitle: 'Modal Screen',
        }}
      />
    </Stack>
  );
}`}
      </CodeBlock>

      <h3>Nested Navigation</h3>
      <CodeBlock>
{`src/app/
├── _layout.tsx          # Root Stack
├── (tabs)/
│   ├── _layout.tsx      # Tabs Navigator
│   ├── index.tsx        # Tab 1
│   └── shop/
│       ├── _layout.tsx  # Shop Stack
│       ├── index.tsx    # Shop home
│       └── [id].tsx     # Product detail`}
      </CodeBlock>

      <h2>Best Practices</h2>

      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use type-safe navigation</h4>
          <p className="text-slate-400 text-sm">
            Leverage TypeScript to catch navigation errors at compile time.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Keep navigation in ViewModels</h4>
          <p className="text-slate-400 text-sm">
            Don't navigate directly from Views - let ViewModels handle it.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use route groups</h4>
          <p className="text-slate-400 text-sm">
            Organize related screens without cluttering URLs.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Configure deep linking</h4>
          <p className="text-slate-400 text-sm">
            Set up your app scheme for better user experience.
          </p>
        </div>
      </div>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/concepts/state"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            State Management →
          </h3>
          <p className="text-slate-400 text-sm">
            Learn how to manage global state with Zustand.
          </p>
        </Link>
      </div>
    </div>
  );
}
