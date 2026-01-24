"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function ModelLayerPage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Model Layer</h1>
      <p className="lead">
        The Model layer represents your application's data, business logic, and data sources.
        It's completely independent of the UI and can be reused across different platforms.
      </p>

      <h2>What is the Model Layer?</h2>
      <p>
        In MVVM architecture, the Model is responsible for:
      </p>
      <ul>
        <li><strong>Data structures</strong> - Entities and type definitions</li>
        <li><strong>Business rules</strong> - Validation and domain logic</li>
        <li><strong>Data sources</strong> - API clients and local storage</li>
        <li><strong>Data persistence</strong> - Saving and retrieving data</li>
      </ul>

      <h2>Folder Structure</h2>
      <CodeBlock>
{`src/
├── domain/               # Business layer
│   ├── entities/         # Type definitions
│   │   ├── user.ts
│   │   ├── post.ts
│   │   └── product.ts
│   └── schemas/          # Validation schemas
│       ├── user.schema.ts
│       ├── post.schema.ts
│       └── product.schema.ts
│
└── data/                 # Data layer
    ├── api/              # HTTP clients
    │   ├── client.ts
    │   └── endpoints/
    │       ├── users.ts
    │       ├── posts.ts
    │       └── products.ts
    └── storage/          # Local persistence
        ├── mmkv.ts
        ├── user.storage.ts
        └── app.storage.ts`}
      </CodeBlock>

      <h2>1. Entities (Domain)</h2>
      <p>
        Entities are TypeScript interfaces that define the shape of your data.
        They live in <code>src/domain/entities/</code>.
      </p>

      <h3>Example: User Entity</h3>
      <CodeBlock language="typescript" title="src/domain/entities/user.ts">
{`export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  bio: string;
  website?: string;
  socialLinks: {
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
  followers: number;
  following: number;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  avatar?: string;
  bio?: string;
}`}
      </CodeBlock>

      <Callout type="info">
        Entities are pure TypeScript interfaces with no implementation. They represent your domain model.
      </Callout>

      <h2>2. Schemas (Validation)</h2>
      <p>
        Schemas use Zod to validate data at runtime. They ensure type safety beyond TypeScript's compile-time checks.
      </p>

      <h3>Example: User Schema</h3>
      <CodeBlock language="typescript" title="src/domain/schemas/user.schema.ts">
{`import { z } from 'zod';

export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(50),
  email: z.string().email(),
  avatar: z.string().url().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createUserSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),
});

export const updateUserSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  email: z.string().email().optional(),
  avatar: z.string().url().optional(),
  bio: z.string().max(200).optional(),
}).strict();

// Infer TypeScript types from schemas
export type UserSchemaType = z.infer<typeof userSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;`}
      </CodeBlock>

      <Callout type="success">
        Zod schemas provide both runtime validation and TypeScript type inference.
      </Callout>

      <h2>3. API Layer (Data Access)</h2>
      <p>
        API clients handle communication with remote servers. They live in <code>src/data/api/</code>.
      </p>

      <h3>Example: API Client Setup</h3>
      <CodeBlock language="typescript" title="src/data/api/axios.client.ts">
{`import { createHttpClient, IHttpClient } from '@/data/api';
import { IStorage } from '@/data/storage';

// O httpClient é criado via factory no bootstrap
export const createHttpClient = (storage: IStorage, baseURL: string): IHttpClient => {
  // Implementação com Axios
  // - Adiciona token automaticamente via interceptor
  // - Trata refresh token em 401
  // - Normaliza erros
  // Ver: src/data/api/axios.client.ts
};

// Uso no código:
import { getHttpClient } from '@/core/config';

const httpClient = getHttpClient();

// Define token após login
httpClient.setAuthToken(token);

// Remove token no logout
httpClient.setAuthToken(null);

// Muda base URL se necessário
httpClient.setBaseUrl('https://api.staging.com');`}
      </CodeBlock>

      <h3>Example: Users API Endpoint</h3>
      <CodeBlock language="typescript" title="src/data/api/endpoints/users.ts">
{`import { getHttpClient } from '@/core/config';
import type { User, UserProfile, CreateUserInput, UpdateUserInput } from '@/domain/entities/user';

export const userApi = {
  // Get user by ID
  getUser: async (id: string): Promise<User> => {
    const httpClient = getHttpClient();
    const { data } = await httpClient.get<User>(\`/users/\${id}\`);
    return data;
  },

  // Get user profile
  getProfile: async (id: string): Promise<UserProfile> => {
    const httpClient = getHttpClient();
    const { data } = await httpClient.get<UserProfile>(\`/users/\${id}/profile\`);
    return data;
  },

  // Create user
  createUser: async (input: CreateUserInput): Promise<User> => {
    const httpClient = getHttpClient();
    const { data } = await httpClient.post<User, CreateUserInput>('/users', input);
    return data;
  },

  // Update user
  updateUser: async (id: string, input: UpdateUserInput): Promise<User> => {
    const httpClient = getHttpClient();
    const { data } = await httpClient.put<User, UpdateUserInput>(\`/users/\${id}\`, input);
    return data;
  },

  // Delete user
  deleteUser: async (id: string): Promise<void> => {
    const httpClient = getHttpClient();
    await httpClient.delete<void>(\`/users/\${id}\`);
  },

  // Search users
  searchUsers: async (query: string): Promise<User[]> => {
    const httpClient = getHttpClient();
    const { data } = await httpClient.get<User[]>('/users/search', {
      params: { q: query },
    });
    return data;
  },
};`}
      </CodeBlock>

      <h2>4. Storage Layer (Local Persistence)</h2>
      <p>
        Storage utilities handle local data persistence using MMKV.
      </p>

      <h3>Example: User Storage</h3>
      <CodeBlock language="typescript" title="src/data/storage/user.storage.ts">
{`import { storage } from './mmkv';
import type { User } from '@/domain/entities/user';

export const userStorage = {
  // Save current user
  setCurrentUser: (user: User) => {
    storage.set('current_user', JSON.stringify(user));
  },

  // Get current user
  getCurrentUser: (): User | null => {
    const data = storage.getString('current_user');
    return data ? JSON.parse(data) : null;
  },

  // Remove current user
  clearCurrentUser: () => {
    storage.delete('current_user');
  },

  // Save auth token
  setAuthToken: (token: string) => {
    storage.set('auth_token', token);
  },

  // Get auth token
  getAuthToken: (): string | null => {
    return storage.getString('auth_token') || null;
  },

  // Clear auth data
  clearAuth: () => {
    storage.delete('auth_token');
    storage.delete('current_user');
  },
};`}
      </CodeBlock>

      <Callout type="warning">
        Never store sensitive data like passwords in local storage. Only store tokens and non-sensitive user data.
      </Callout>

      <h2>Model Layer Best Practices</h2>

      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Keep it pure</h4>
          <p className="text-slate-400 text-sm">
            The Model should have no dependencies on UI or presentation logic.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Use TypeScript interfaces</h4>
          <p className="text-slate-400 text-sm">
            Define clear interfaces for all entities to ensure type safety.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Validate with Zod</h4>
          <p className="text-slate-400 text-sm">
            Use Zod schemas for runtime validation, especially for API responses and user input.
          </p>
        </div>

        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Separate concerns</h4>
          <p className="text-slate-400 text-sm">
            Keep entities, schemas, API logic, and storage separate for better maintainability.
          </p>
        </div>
      </div>

      <h2>Complete Example</h2>
      <p>Here's how all pieces work together:</p>

      <CodeBlock language="typescript" title="Complete workflow">
{`// 1. Define entity
// src/domain/entities/post.ts
export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: Date;
}

// 2. Create schema
// src/domain/schemas/post.schema.ts
import { z } from 'zod';

export const createPostSchema = z.object({
  title: z.string().min(5).max(100),
  content: z.string().min(10),
});

// 3. Build API client
// src/data/api/endpoints/posts.ts
export const postApi = {
  getPosts: async (): Promise<Post[]> => {
    const { data } = await apiClient.get('/posts');
    return data;
  },
  
  createPost: async (input: CreatePostInput): Promise<Post> => {
    // Validate before sending
    createPostSchema.parse(input);
    const { data } = await apiClient.post('/posts', input);
    return data;
  },
};

// 4. Use in ViewModel (next layer)
// The ViewModel will use these Model components
// to manage data and expose it to the View`}
      </CodeBlock>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/architecture/view"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            View Layer →
          </h3>
          <p className="text-slate-400 text-sm">
            Learn how Views consume data from ViewModels.
          </p>
        </Link>

        <Link
          href="/docs/architecture/viewmodel"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-green-400 transition-colors">
            ViewModel Layer →
          </h3>
          <p className="text-slate-400 text-sm">
            Discover how ViewModels bridge Model and View.
          </p>
        </Link>
      </div>
    </div>
  );
}
