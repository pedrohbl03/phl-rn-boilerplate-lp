"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function StateManagementPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>State Management</h1>
      <p className="lead">
        This boilerplate uses a hybrid approach combining Zustand for global state
        and React Query for server state, providing a robust and scalable solution.
      </p>

      <h2>State Categories</h2>
      <div className="not-prose grid md:grid-cols-2 gap-4 my-6">
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-2">🌍 Global State (Zustand)</h3>
          <p className="text-slate-400 text-sm">
            User authentication, app settings, persistent UI state
          </p>
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-2">🔄 Server State (React Query)</h3>
          <p className="text-slate-400 text-sm">
            API data, caching, synchronization, background refetch
          </p>
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-2">📝 Local State (useState)</h3>
          <p className="text-slate-400 text-sm">
            Form inputs, modals, component-specific UI state
          </p>
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-2">🎛️ URL State (Expo Router)</h3>
          <p className="text-slate-400 text-sm">
            Navigation state, search params, deep linking
          </p>
        </div>
      </div>

      <h2>Zustand - Global State</h2>
      <p>Zustand is a minimal, fast state management library perfect for React Native.</p>

      <h3>Creating a Store</h3>
      <CodeBlock language="typescript" title="src/stores/auth.store.ts">
{`import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storage } from '@/data/storage/mmkv';
import type { User } from '@/domain/entities/user';

interface AuthState {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,

      // Actions
      login: (token, user) => set({ 
        token, 
        user, 
        isAuthenticated: true 
      }),

      logout: () => set({ 
        token: null, 
        user: null, 
        isAuthenticated: false 
      }),

      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => ({
        getItem: (name) => storage.getString(name) ?? null,
        setItem: (name, value) => storage.set(name, value),
        removeItem: (name) => storage.delete(name),
      })),
    }
  )
);`}
      </CodeBlock>

      <h3>Using a Store</h3>
      <CodeBlock language="typescript">
{`// In a component or ViewModel
import { useAuthStore } from '@/stores/auth.store';

export function useProfileViewModel() {
  // Select specific state (prevents unnecessary re-renders)
  const user = useAuthStore(state => state.user);
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  
  // Select actions
  const logout = useAuthStore(state => state.logout);
  const updateUser = useAuthStore(state => state.updateUser);

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return { user, isAuthenticated, handleLogout, updateUser };
}`}
      </CodeBlock>

      <Callout type="info">
        Always select specific properties from stores to optimize re-renders.
        Don't use <code>const state = useAuthStore()</code> - this subscribes to all changes!
      </Callout>

      <h3>Store Best Practices</h3>
      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Keep stores focused</h4>
          <p className="text-slate-400 text-sm">
            One store per domain: auth.store, settings.store, cart.store
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use selectors</h4>
          <p className="text-slate-400 text-sm">
            Select only the state you need to prevent unnecessary re-renders
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Include actions in store</h4>
          <p className="text-slate-400 text-sm">
            Keep state and actions together for better organization
          </p>
        </div>
      </div>

      <h2>React Query - Server State</h2>
      <p>React Query handles all server state: fetching, caching, synchronization, and updates.</p>

      <h3>Setup</h3>
      <CodeBlock language="typescript" title="src/app/_layout.tsx">
{`import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000,   // 10 minutes
    },
  },
});

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Slot />
    </QueryClientProvider>
  );
}`}
      </CodeBlock>

      <h3>Queries - Fetching Data</h3>
      <CodeBlock language="typescript">
{`import { useQuery } from '@tanstack/react-query';
import { taskApi } from '@/data/api/endpoints/tasks';

export function useTaskListViewModel() {
  const { 
    data, 
    isLoading, 
    error, 
    refetch 
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: taskApi.getTasks,
    staleTime: 5 * 60 * 1000, // Consider fresh for 5 minutes
  });

  return {
    tasks: data ?? [],
    isLoading,
    error,
    refetch,
  };
}`}
      </CodeBlock>

      <h3>Mutations - Updating Data</h3>
      <CodeBlock language="typescript">
{`import { useMutation, useQueryClient } from '@tanstack/react-query';
import { taskApi } from '@/data/api/endpoints/tasks';

export function useTaskActionsViewModel() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: () => {
      // Refetch tasks list
      queryClient.invalidateQueries(['tasks']);
    },
  });

  const updateMutation = useMutation({
    mutationFn: taskApi.updateTask,
    onMutate: async (updatedTask) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries(['tasks']);

      // Optimistic update
      const previousTasks = queryClient.getQueryData(['tasks']);
      queryClient.setQueryData(['tasks'], (old: any[]) =>
        old.map(t => t.id === updatedTask.id ? updatedTask : t)
      );

      return { previousTasks };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      queryClient.setQueryData(['tasks'], context?.previousTasks);
    },
  });

  return {
    createTask: createMutation.mutate,
    updateTask: updateMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
  };
}`}
      </CodeBlock>

      <h3>Pagination & Infinite Queries</h3>
      <CodeBlock language="typescript">
{`import { useInfiniteQuery } from '@tanstack/react-query';

export function useInfinitePostsViewModel() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: ({ pageParam = 1 }) => 
      postApi.getPosts({ page: pageParam, limit: 20 }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
  });

  const posts = data?.pages.flatMap(page => page.data) ?? [];

  return {
    posts,
    loadMore: fetchNextPage,
    hasMore: hasNextPage,
    isLoadingMore: isFetchingNextPage,
  };
}`}
      </CodeBlock>

      <h2>Local Component State</h2>
      <p>Use React's built-in hooks for component-local state:</p>

      <CodeBlock language="typescript">
{`import { useState, useCallback } from 'react';

export function useFilterViewModel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleSelectCategory = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  const toggleFilter = useCallback(() => {
    setIsFilterOpen(prev => !prev);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory(null);
  }, []);

  return {
    searchQuery,
    selectedCategory,
    isFilterOpen,
    handleSearch,
    handleSelectCategory,
    toggleFilter,
    clearFilters,
  };
}`}
      </CodeBlock>

      <h2>State Flow Diagram</h2>
      <div className="not-prose my-8 p-6 glass rounded-xl">
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`User Interaction (View)
        │
        ▼
   ViewModel Hook
        │
        ├─────► useState ────► Local Component State
        │                      (form inputs, UI toggles)
        │
        ├─────► useQuery ────► React Query Cache
        │                      (server data, auto-refetch)
        │
        └─────► useStore ────► Zustand Store
                               (global app state)
                                      │
                                      ▼
                               MMKV Storage
                               (persistence)`}
        </pre>
      </div>

      <h2>When to Use What?</h2>
      <table>
        <thead>
          <tr>
            <th>Use Case</th>
            <th>Solution</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>User authentication</td>
            <td>Zustand (persisted)</td>
          </tr>
          <tr>
            <td>App theme/language</td>
            <td>Zustand (persisted)</td>
          </tr>
          <tr>
            <td>Fetching API data</td>
            <td>React Query</td>
          </tr>
          <tr>
            <td>Form input values</td>
            <td>useState or React Hook Form</td>
          </tr>
          <tr>
            <td>Modal open/closed</td>
            <td>useState</td>
          </tr>
          <tr>
            <td>Shopping cart</td>
            <td>Zustand (persisted)</td>
          </tr>
          <tr>
            <td>Current screen</td>
            <td>Expo Router (URL state)</td>
          </tr>
        </tbody>
      </table>

      <h2>Testing State</h2>

      <h3>Testing Zustand Stores</h3>
      <CodeBlock language="typescript">
{`import { act, renderHook } from '@testing-library/react-hooks';
import { useAuthStore } from '@/stores/auth.store';

describe('useAuthStore', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useAuthStore());
    act(() => result.current.logout()); // Reset store
  });

  it('logs in user', () => {
    const { result } = renderHook(() => useAuthStore());
    
    act(() => {
      result.current.login('token123', {
        id: '1',
        name: 'John Doe',
      });
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user?.name).toBe('John Doe');
  });
});`}
      </CodeBlock>

      <h3>Testing React Query</h3>
      <CodeBlock language="typescript">
{`import { renderHook, waitFor } from '@testing-library/react-hooks';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTaskListViewModel } from './useTaskListViewModel';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const wrapper = ({ children }) => (
  <QueryClientProvider client={queryClient}>
    {children}
  </QueryClientProvider>
);

it('fetches tasks', async () => {
  const { result } = renderHook(() => useTaskListViewModel(), { wrapper });

  expect(result.current.isLoading).toBe(true);

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(result.current.tasks).toHaveLength(3);
});`}
      </CodeBlock>

      <Callout type="success">
        This hybrid approach gives you the best of both worlds: reactive global state with Zustand
        and powerful server state management with React Query.
      </Callout>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/api/stores"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Store API Reference →
          </h3>
          <p className="text-slate-400 text-sm">
            See all available stores and their methods.
          </p>
        </Link>
        <Link
          href="/docs/concepts/storage"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            Storage & Persistence →
          </h3>
          <p className="text-slate-400 text-sm">
            Learn about MMKV and data persistence.
          </p>
        </Link>
      </div>
    </div>
  );
}
