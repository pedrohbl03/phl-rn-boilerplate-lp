"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function ArchitecturePage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>MVVM Architecture</h1>
      <p className="lead">
        PHL RN Boilerplate implements the Model-View-ViewModel (MVVM) pattern, providing clear
        separation of concerns and making your codebase more maintainable and testable.
      </p>

      <h2>What is MVVM?</h2>
      <p>
        MVVM is an architectural pattern that separates your application into three distinct layers:
      </p>

      <div className="not-prose grid md:grid-cols-3 gap-4 my-8">
        <div className="glass rounded-xl p-6">
          <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-blue-400">M</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Model</h3>
          <p className="text-slate-400 text-sm">
            Data structures, business logic, and data sources (API, storage).
          </p>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-purple-400">V</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">View</h3>
          <p className="text-slate-400 text-sm">
            UI components that display data and capture user interactions.
          </p>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-green-400">VM</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">ViewModel</h3>
          <p className="text-slate-400 text-sm">
            Bridge between Model and View, managing presentation logic and state.
          </p>
        </div>
      </div>

      <h2>Architecture Overview</h2>
      <p>Here's how data flows through the MVVM pattern:</p>

      <div className="not-prose my-8 p-6 glass rounded-xl">
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`┌─────────────────────────────────────────────────────────┐
│                          View                           │
│  (Screens, Components - UI Only)                        │
│                                                         │
│  • Displays data from ViewModel                         │
│  • Captures user input                                  │
│  • No business logic                                    │
└────────────────────┬────────────────────────────────────┘
                     │ observes state
                     │ calls actions
                     ▼
┌─────────────────────────────────────────────────────────┐
│                       ViewModel                         │
│  (Hooks - Presentation Logic)                           │
│                                                         │
│  • Manages UI state                                     │
│  • Formats data for display                             │
│  • Exposes actions to View                              │
│  • Orchestrates Model operations                        │
└────────────────────┬────────────────────────────────────┘
                     │ reads/writes
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│                         Model                           │
│  (Entities, API, Storage - Data & Business Logic)       │
│                                                         │
│  • Domain entities and types                            │
│  • API clients and data fetching                        │
│  • Local storage (MMKV)                                 │
│  • Business rules and validation                        │
└─────────────────────────────────────────────────────────┘`}
        </pre>
      </div>

      <h2>Model Layer</h2>
      <p>
        The Model represents your application's data and business logic. It's independent of the UI
        and can be reused across different platforms.
      </p>

      <h3>Model Folder Structure</h3>
      <CodeBlock>
{`src/
├── domain/               # Business layer
│   ├── entities/         # Type definitions
│   │   └── user.ts
│   └── schemas/          # Validation schemas
│       └── user.schema.ts
│
└── data/                 # Data layer
    ├── api/              # HTTP clients
    │   ├── client.ts
    │   └── endpoints/
    │       └── users.ts
    └── storage/          # Local persistence
        └── user.storage.ts`}
      </CodeBlock>

      <h3>Example: User Entity</h3>
      <CodeBlock language="typescript" title="src/domain/entities/user.ts">
{`export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface UserProfile extends User {
  bio: string;
  website?: string;
  socialLinks: {
    twitter?: string;
    github?: string;
  };
}`}
      </CodeBlock>

      <h3>Example: Validation Schema</h3>
      <CodeBlock language="typescript" title="src/domain/schemas/user.schema.ts">
{`import { z } from 'zod';

export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(50),
  email: z.string().email(),
  avatar: z.string().url().optional(),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(50),
  bio: z.string().max(200),
  website: z.string().url().optional(),
});`}
      </CodeBlock>

      <Callout type="info">
        Learn more about the Model layer in the <Link href="/docs/architecture/model">Model Layer Guide</Link>.
      </Callout>

      <h2>View Layer</h2>
      <p>
        The View is responsible only for rendering UI. It receives data from the ViewModel and
        delegates all actions back to it. Views should be "dumb" components with no business logic.
      </p>

      <h3>View Folder Structure</h3>
      <CodeBlock>
{`src/
├── app/                        # Expo Router pages
│   └── (tabs)/
│       └── profile.tsx         # Route component
│
└── presentation/
    └── screens/
        └── ProfileScreen.tsx   # Screen component`}
      </CodeBlock>

      <h3>Example: Profile Screen</h3>
      <CodeBlock language="typescript" title="src/presentation/screens/ProfileScreen.tsx">
{`import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useProfileViewModel } from '../viewmodels/useProfileViewModel';

export function ProfileScreen() {
  // Get all data and actions from ViewModel
  const vm = useProfileViewModel();

  if (vm.isLoading) {
    return <LoadingSpinner />;
  }

  if (vm.error) {
    return <ErrorMessage message={vm.error} />;
  }

  return (
    <View className="flex-1 bg-slate-950 p-4">
      <Image
        source={{ uri: vm.user.avatar }}
        className="w-24 h-24 rounded-full"
      />
      <Text className="text-2xl font-bold text-white mt-4">
        {vm.user.name}
      </Text>
      <Text className="text-slate-400">
        {vm.user.email}
      </Text>
      
      <TouchableOpacity
        onPress={vm.handleEditProfile}
        className="mt-6 bg-blue-500 px-6 py-3 rounded-lg"
      >
        <Text className="text-white font-semibold">
          Edit Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}`}
      </CodeBlock>

      <Callout type="success" title="View Best Practices">
        • No business logic or data manipulation<br/>
        • Only render UI based on ViewModel state<br/>
        • Call ViewModel actions for all interactions<br/>
        • Keep components focused and reusable
      </Callout>

      <h2>ViewModel Layer</h2>
      <p>
        The ViewModel is the brain of your feature. It manages state, processes data, and exposes
        everything the View needs through a clean interface.
      </p>

      <h3>ViewModel Folder Structure</h3>
      <CodeBlock>
{`src/
└── presentation/
    └── viewmodels/
        └── useProfileViewModel.ts`}
      </CodeBlock>

      <h3>Example: Profile ViewModel</h3>
      <CodeBlock language="typescript" title="src/presentation/viewmodels/useProfileViewModel.ts">
{`import { useCallback } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { userApi } from '@/data/api/endpoints/users';
import { useAuthStore } from '@/stores/auth.store';

export function useProfileViewModel() {
  const userId = useAuthStore(state => state.userId);
  
  // Fetch user data
  const { data: user, isLoading, error } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => userApi.getUser(userId),
  });

  // Update profile mutation
  const updateMutation = useMutation({
    mutationFn: userApi.updateProfile,
    onSuccess: () => {
      // Refetch user data
      queryClient.invalidateQueries(['user', userId]);
    },
  });

  // Actions
  const handleEditProfile = useCallback(() => {
    router.push('/edit-profile');
  }, []);

  const handleUpdateProfile = useCallback((data: UpdateProfileInput) => {
    updateMutation.mutate(data);
  }, [updateMutation]);

  // Return interface for the View
  return {
    // State
    user,
    isLoading,
    error: error?.message,
    isUpdating: updateMutation.isPending,
    
    // Actions
    handleEditProfile,
    handleUpdateProfile,
  };
}`}
      </CodeBlock>

      <Callout type="info">
        ViewModels are custom React hooks that encapsulate all the logic for a screen or feature.
      </Callout>

      <h2>Benefits of MVVM</h2>

      <div className="not-prose space-y-4 my-8">
        <div className="glass rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">✅ Separation of Concerns</h3>
          <p className="text-slate-400 text-sm">
            Each layer has a single responsibility, making code easier to understand and maintain.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">✅ Testability</h3>
          <p className="text-slate-400 text-sm">
            ViewModels can be tested independently without rendering UI, making unit tests faster and more reliable.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">✅ Reusability</h3>
          <p className="text-slate-400 text-sm">
            Logic in ViewModels can be shared across multiple Views or even different platforms.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">✅ Collaboration</h3>
          <p className="text-slate-400 text-sm">
            Teams can work in parallel: designers on Views, developers on ViewModels and Models.
          </p>
        </div>
      </div>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/architecture/model"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Deep Dive: Model Layer →
          </h3>
          <p className="text-slate-400 text-sm">
            Learn about entities, schemas, API clients, and storage.
          </p>
        </Link>

        <Link
          href="/docs/guides/first-screen"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            Build a Screen with MVVM →
          </h3>
          <p className="text-slate-400 text-sm">
            Follow a practical guide to create a complete feature using MVVM.
          </p>
        </Link>
      </div>
    </div>
  );
}
