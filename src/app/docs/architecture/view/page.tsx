"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function ViewLayerPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>View Layer</h1>
      <p className="lead">
        The View layer is responsible for rendering the user interface. In MVVM, Views are "dumb" 
        components that only display data and delegate all logic to ViewModels.
      </p>

      <h2>What is the View Layer?</h2>
      <p>
        Views in MVVM are React components that:
      </p>
      <ul>
        <li><strong>Render UI</strong> - Display data from ViewModels</li>
        <li><strong>Capture input</strong> - Handle user interactions</li>
        <li><strong>Delegate logic</strong> - Call ViewModel actions</li>
        <li><strong>No business logic</strong> - Stay pure and testable</li>
      </ul>

      <Callout type="info">
        Views should never contain business logic, API calls, or state management. All of that belongs in the ViewModel.
      </Callout>

      <h2>Folder Structure</h2>
      <CodeBlock>
{`src/
├── app/                        # Routes (Expo Router)
│   ├── (tabs)/
│   │   ├── index.tsx          # Home route
│   │   ├── profile.tsx        # Profile route
│   │   └── settings.tsx       # Settings route
│   └── user/
│       └── [id].tsx           # Dynamic user route
│
└── presentation/
    └── screens/                # Screen components (Views)
        ├── HomeScreen.tsx
        ├── ProfileScreen.tsx
        ├── SettingsScreen.tsx
        └── UserDetailScreen.tsx`}
      </CodeBlock>

      <h2>View Responsibilities</h2>

      <div className="not-prose grid md:grid-cols-2 gap-4 my-8">
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-3">✅ Views Should</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>• Render UI based on ViewModel state</li>
            <li>• Call ViewModel actions</li>
            <li>• Handle layout and styling</li>
            <li>• Be easily testable</li>
          </ul>
        </div>

        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-3">❌ Views Should NOT</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>• Contain business logic</li>
            <li>• Make API calls directly</li>
            <li>• Manage complex state</li>
            <li>• Format or transform data</li>
          </ul>
        </div>
      </div>

      <h2>Basic View Example</h2>
      <p>Here's a simple view that follows MVVM principles:</p>

      <CodeBlock language="typescript" title="src/presentation/screens/ProfileScreen.tsx">
{`import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfileViewModel } from '../viewmodels/useProfileViewModel';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

export function ProfileScreen() {
  // Get all data and actions from ViewModel
  const vm = useProfileViewModel();

  // Loading state
  if (vm.isLoading) {
    return <LoadingSpinner />;
  }

  // Error state
  if (vm.error) {
    return (
      <ErrorMessage 
        message={vm.error}
        onRetry={vm.handleRefresh}
      />
    );
  }

  // Main UI
  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="py-6 items-center">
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
        </View>

        {/* Stats */}
        <View className="flex-row gap-4 mb-6">
          <View className="flex-1 glass rounded-xl p-4 items-center">
            <Text className="text-white text-2xl font-bold">
              {vm.stats.posts}
            </Text>
            <Text className="text-slate-400 text-sm">Posts</Text>
          </View>
          <View className="flex-1 glass rounded-xl p-4 items-center">
            <Text className="text-white text-2xl font-bold">
              {vm.stats.followers}
            </Text>
            <Text className="text-slate-400 text-sm">Followers</Text>
          </View>
          <View className="flex-1 glass rounded-xl p-4 items-center">
            <Text className="text-white text-2xl font-bold">
              {vm.stats.following}
            </Text>
            <Text className="text-slate-400 text-sm">Following</Text>
          </View>
        </View>

        {/* Actions */}
        <View className="gap-3">
          <TouchableOpacity
            onPress={vm.handleEditProfile}
            className="bg-blue-500 rounded-xl py-4"
          >
            <Text className="text-white text-center font-semibold">
              Edit Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={vm.handleShare}
            className="glass rounded-xl py-4"
          >
            <Text className="text-white text-center font-semibold">
              Share Profile
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}`}
      </CodeBlock>

      <Callout type="success">
        Notice how the View only renders data and calls actions. No logic, no data manipulation, no API calls.
      </Callout>

      <h2>Route Integration</h2>
      <p>Connect your screen to a route using Expo Router:</p>

      <CodeBlock language="typescript" title="src/app/(tabs)/profile.tsx">
{`import { ProfileScreen } from '@/presentation/screens/ProfileScreen';

export default ProfileScreen;`}
      </CodeBlock>

      <Callout type="info">
        Expo Router files should just export the screen component. Keep all logic in the ViewModel.
      </Callout>

      <h2>Common View Patterns</h2>

      <h3>Conditional Rendering</h3>
      <CodeBlock language="typescript">
{`export function UserListScreen() {
  const vm = useUserListViewModel();

  return (
    <View className="flex-1">
      {vm.isLoading && <LoadingSpinner />}
      
      {vm.error && (
        <ErrorMessage 
          message={vm.error}
          onRetry={vm.handleRefresh}
        />
      )}
      
      {vm.isEmpty && (
        <EmptyState message="No users found" />
      )}
      
      {vm.users.length > 0 && (
        <FlatList
          data={vm.users}
          renderItem={({ item }) => (
            <UserCard
              user={item}
              onPress={() => vm.handleUserPress(item.id)}
            />
          )}
          keyExtractor={(item) => item.id}
        />
      )}
    </View>
  );
}`}
      </CodeBlock>

      <h3>Form Handling</h3>
      <CodeBlock language="typescript">
{`export function LoginScreen() {
  const vm = useLoginViewModel();

  return (
    <View className="flex-1 p-4">
      <Controller
        control={vm.form.control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            label="Email"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
      />

      <Controller
        control={vm.form.control}
        name="password"
        render={({ field, fieldState }) => (
          <Input
            label="Password"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
            secureTextEntry
          />
        )}
      />

      <Button
        onPress={vm.form.handleSubmit(vm.handleLogin)}
        loading={vm.isLoading}
      >
        Login
      </Button>
    </View>
  );
}`}
      </CodeBlock>

      <h3>List with Actions</h3>
      <CodeBlock language="typescript">
{`export function TaskListScreen() {
  const vm = useTaskListViewModel();

  return (
    <FlatList
      data={vm.tasks}
      renderItem={({ item }) => (
        <View className="glass rounded-xl p-4 mb-3">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => vm.handleToggleTask(item.id)}
              className="flex-row items-center flex-1"
            >
              <View className={\`w-6 h-6 rounded-full border-2 mr-3 \${
                item.completed ? 'bg-blue-500 border-blue-500' : 'border-slate-600'
              }\`} />
              <Text className={\`text-white \${
                item.completed ? 'line-through opacity-50' : ''
              }\`}>
                {item.title}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => vm.handleDeleteTask(item.id)}
            >
              <Text className="text-red-400">Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={() => (
        <Text className="text-slate-400 text-center">
          No tasks yet
        </Text>
      )}
    />
  );
}`}
      </CodeBlock>

      <h2>Styling Views</h2>
      <p>Use NativeWind (Tailwind CSS) for styling:</p>

      <CodeBlock language="typescript">
{`// ✅ Good - Using utility classes
<View className="flex-1 bg-slate-950 p-4">
  <Text className="text-2xl font-bold text-white mb-4">
    Title
  </Text>
  <TouchableOpacity className="bg-blue-500 rounded-xl py-4">
    <Text className="text-white text-center font-semibold">
      Button
    </Text>
  </TouchableOpacity>
</View>

// ❌ Avoid - Inline styles
<View style={{ flex: 1, backgroundColor: '#020617', padding: 16 }}>
  <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white' }}>
    Title
  </Text>
</View>`}
      </CodeBlock>

      <h2>View Best Practices</h2>

      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use descriptive names</h4>
          <p className="text-slate-400 text-sm">
            Name components clearly: <code>ProfileScreen</code>, <code>UserListScreen</code>, not <code>Screen1</code>.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Keep Views simple</h4>
          <p className="text-slate-400 text-sm">
            If a View becomes too complex, split it into smaller components.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ One ViewModel per screen</h4>
          <p className="text-slate-400 text-sm">
            Each screen should have its own ViewModel that provides all needed data and actions.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Handle all states</h4>
          <p className="text-slate-400 text-sm">
            Always show loading, error, and empty states - not just the success case.
          </p>
        </div>
      </div>

      <h2>Testing Views</h2>
      <p>Views are easy to test because they're pure components:</p>

      <CodeBlock language="typescript">
{`import { render, fireEvent } from '@testing-library/react-native';
import { ProfileScreen } from './ProfileScreen';
import * as viewModel from '../viewmodels/useProfileViewModel';

describe('ProfileScreen', () => {
  it('displays user information', () => {
    jest.spyOn(viewModel, 'useProfileViewModel').mockReturnValue({
      user: { name: 'John Doe', email: 'john@example.com' },
      isLoading: false,
      error: null,
      handleEditProfile: jest.fn(),
    });

    const { getByText } = render(<ProfileScreen />);
    
    expect(getByText('John Doe')).toBeTruthy();
    expect(getByText('john@example.com')).toBeTruthy();
  });

  it('calls handleEditProfile when button pressed', () => {
    const mockHandleEdit = jest.fn();
    jest.spyOn(viewModel, 'useProfileViewModel').mockReturnValue({
      user: { name: 'John Doe' },
      handleEditProfile: mockHandleEdit,
    });

    const { getByText } = render(<ProfileScreen />);
    fireEvent.press(getByText('Edit Profile'));
    
    expect(mockHandleEdit).toHaveBeenCalled();
  });
});`}
      </CodeBlock>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/architecture/viewmodel"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            ViewModel Layer →
          </h3>
          <p className="text-slate-400 text-sm">
            Learn how ViewModels provide data and actions to Views.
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
            Follow a complete tutorial to build a feature with MVVM.
          </p>
        </Link>
      </div>
    </div>
  );
}
