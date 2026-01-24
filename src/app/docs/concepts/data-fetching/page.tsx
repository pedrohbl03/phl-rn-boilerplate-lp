"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function DataFetchingPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Data Fetching</h1>
      <p className="lead">
        Learn how to fetch data from APIs using the custom hooks built into the boilerplate.
      </p>

      <h2>Overview</h2>
      <p>
        The boilerplate provides two custom hooks that wrap React Query and integrate with the HTTP client:
      </p>
      <ul>
        <li><strong>useApiQuery</strong> - For GET requests (fetching data)</li>
        <li><strong>useApiMutation</strong> - For POST, PUT, PATCH, DELETE requests (modifying data)</li>
      </ul>

      <Callout type="info">
        These hooks automatically use the configured httpClient with authentication, error handling, and interceptors built-in.
      </Callout>

      <h2>useApiQuery</h2>
      <p>
        Custom hook that combines React Query with the httpClient from the boilerplate. Perfect for fetching data from APIs.
      </p>

      <h3>Basic Usage</h3>
      <CodeBlock language="typescript">
{`import { useApiQuery } from '@/hooks/useApi';

export function useUserListViewModel() {
  const { data, isLoading, error, refetch } = useApiQuery<User[]>(
    ['users'],           // Query key for caching
    '/api/users'         // Endpoint
  );

  return {
    users: data?.data ?? [],  // Access response data
    isLoading,
    error,
    refetch,
  };
}`}
      </CodeBlock>

      <h3>With React Query Options</h3>
      <CodeBlock language="typescript">
{`const { data, isLoading } = useApiQuery<Post[]>(
  ['posts', 'featured'],
  '/api/posts/featured',
  {
    staleTime: 5 * 60 * 1000,  // 5 minutes
    gcTime: 10 * 60 * 1000,    // 10 minutes
    enabled: true,              // Run immediately
    refetchOnWindowFocus: false,
  }
);`}
      </CodeBlock>

      <h3>Response Structure</h3>
      <CodeBlock language="typescript">
{`const { data } = useApiQuery<User[]>(['users'], '/api/users');

// data contains:
{
  data: User[],           // Response body
  status: 200,            // HTTP status code
  headers: { ... }        // Response headers
}`}
      </CodeBlock>

      <h2>useApiMutation</h2>
      <p>
        Custom hook for mutations (POST, PUT, PATCH, DELETE) that modify data on the server.
      </p>

      <h3>POST Request</h3>
      <CodeBlock language="typescript">
{`import { useApiMutation } from '@/hooks/useApi';
import { useQueryClient } from '@tanstack/react-query';

export function useCreateUserViewModel() {
  const queryClient = useQueryClient();
  
  const createMutation = useApiMutation<User, CreateUserInput>(
    'post',
    '/api/users',
    {
      onSuccess: () => {
        // Invalidate and refetch users list
        queryClient.invalidateQueries({ queryKey: ['users'] });
      },
      onError: (error) => {
        console.error('Failed to create user:', error.message);
      },
    }
  );

  const handleCreateUser = (userData: CreateUserInput) => {
    createMutation.mutate(userData);
  };

  return {
    handleCreateUser,
    isCreating: createMutation.isPending,
    error: createMutation.error,
  };
}`}
      </CodeBlock>

      <h3>PUT Request with Dynamic URL</h3>
      <CodeBlock language="typescript">
{`const updateMutation = useApiMutation<User, UpdateUserInput>(
  'put',
  (variables) => \`/api/users/\${variables.id}\`,  // Dynamic URL
  {
    onSuccess: (response) => {
      console.log('User updated:', response.data);
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  }
);

// Usage
updateMutation.mutate({ 
  id: '123', 
  name: 'John Updated',
  email: 'john@example.com'
});`}
      </CodeBlock>

      <h3>DELETE Request</h3>
      <CodeBlock language="typescript">
{`const deleteMutation = useApiMutation<void, string>(
  'delete',
  (id) => \`/api/users/\${id}\`,
  {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  }
);

// Usage
const handleDelete = (userId: string) => {
  deleteMutation.mutate(userId);
};`}
      </CodeBlock>

      <h3>PATCH Request</h3>
      <CodeBlock language="typescript">
{`const patchMutation = useApiMutation<User, Partial<User>>(
  'patch',
  (variables) => \`/api/users/\${variables.id}\`,
  {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  }
);

// Usage - update only specific fields
patchMutation.mutate({ 
  id: '123', 
  status: 'active' 
});`}
      </CodeBlock>

      <h2>Complete Example</h2>
      <p>Here's a complete ViewModel with both query and mutation:</p>

      <CodeBlock language="typescript" title="src/presentation/viewmodels/useTaskViewModel.ts">
{`import { useApiQuery, useApiMutation } from '@/hooks/useApi';
import { useQueryClient } from '@tanstack/react-query';
import type { Task, CreateTaskInput, UpdateTaskInput } from '@/domain/entities/task';

export function useTaskViewModel() {
  const queryClient = useQueryClient();

  // Fetch tasks
  const { data, isLoading, error } = useApiQuery<Task[]>(
    ['tasks'],
    '/api/tasks'
  );

  // Create task
  const createMutation = useApiMutation<Task, CreateTaskInput>(
    'post',
    '/api/tasks',
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['tasks'] });
      },
    }
  );

  // Update task
  const updateMutation = useApiMutation<Task, UpdateTaskInput>(
    'put',
    (variables) => \`/api/tasks/\${variables.id}\`,
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['tasks'] });
      },
    }
  );

  // Delete task
  const deleteMutation = useApiMutation<void, string>(
    'delete',
    (id) => \`/api/tasks/\${id}\`,
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['tasks'] });
      },
    }
  );

  return {
    // Data
    tasks: data?.data ?? [],
    isLoading,
    error,

    // Actions
    createTask: (task: CreateTaskInput) => createMutation.mutate(task),
    updateTask: (task: UpdateTaskInput) => updateMutation.mutate(task),
    deleteTask: (id: string) => deleteMutation.mutate(id),

    // Status
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}`}
      </CodeBlock>

      <h2>Using in a View</h2>
      <CodeBlock language="typescript" title="src/presentation/screens/TaskScreen.tsx">
{`import { View, Text, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useTaskViewModel } from '../viewmodels/useTaskViewModel';

export default function TaskScreen() {
  const { 
    tasks, 
    isLoading, 
    error,
    deleteTask,
    isDeleting 
  } = useTaskViewModel();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-red-500">Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View className="bg-white dark:bg-slate-800 p-4 mb-2 rounded-lg">
          <Text className="text-lg font-semibold">{item.title}</Text>
          <Text className="text-slate-600 dark:text-slate-400">
            {item.description}
          </Text>
          <Pressable
            onPress={() => deleteTask(item.id)}
            disabled={isDeleting}
            className="mt-2"
          >
            <Text className="text-red-500">
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Text>
          </Pressable>
        </View>
      )}
    />
  );
}`}
      </CodeBlock>

      <h2>Type Safety</h2>
      <p>Both hooks are fully typed with TypeScript generics:</p>

      <CodeBlock language="typescript">
{`// useApiQuery<ResponseType>
const { data } = useApiQuery<User[]>(
  ['users'], 
  '/api/users'
);
// data.data is typed as User[]

// useApiMutation<ResponseType, VariablesType>
const mutation = useApiMutation<User, CreateUserInput>(
  'post',
  '/api/users'
);
// mutation.mutate expects CreateUserInput
// response.data is typed as User`}
      </CodeBlock>

      <h2>Error Handling</h2>
      <CodeBlock language="typescript">
{`const { error } = useApiQuery<User[]>(['users'], '/api/users');

if (error) {
  // Error is normalized by httpClient
  const err = error as Error & { status?: number };
  
  if (err.status === 404) {
    return <Text>Users not found</Text>;
  }
  
  if (err.status === 401) {
    // Redirect to login
    router.push('/login');
  }
  
  return <Text>Error: {err.message}</Text>;
}`}
      </CodeBlock>

      <Callout type="success">
        The httpClient automatically handles authentication tokens, retries, and error normalization!
      </Callout>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link href="/docs/concepts/state" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            State Management →
          </h3>
          <p className="text-slate-400 text-sm">Learn about Zustand and React Query</p>
        </Link>
        <Link href="/docs/guides/api" className="glass rounded-xl p-6 hover:bg-white/10 transition-all group">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            API Integration Guide →
          </h3>
          <p className="text-slate-400 text-sm">Step-by-step API integration</p>
        </Link>
      </div>
    </div>
  );
}
