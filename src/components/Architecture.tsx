"use client";

const layers = [
  {
    name: "Presentation",
    color: "from-blue-500 to-blue-600",
    items: ["Screens", "Components", "ViewModels", "Hooks"],
  },
  {
    name: "Domain",
    color: "from-purple-500 to-purple-600",
    items: ["Entities", "Schemas", "Business Logic"],
  },
  {
    name: "Data",
    color: "from-green-500 to-green-600",
    items: ["API Client", "Storage", "Repositories"],
  },
  {
    name: "Core",
    color: "from-orange-500 to-orange-600",
    items: ["Config", "Bootstrap", "Providers"],
  },
];

const folders = `src/
├── app/              # Expo Router (file-based routing)
│   ├── _layout.tsx   # Root layout
│   └── (tabs)/       # Tab navigator group
├── components/       # Reusable UI components
│   ├── ui/           # Design system components
│   └── dev/          # Development tools
├── core/             # App configuration
│   └── config/       # Bootstrap, env, etc.
├── data/             # Data layer
│   ├── api/          # HTTP client
│   └── storage/      # MMKV storage
├── domain/           # Business layer
│   ├── entities/     # Data models
│   └── schemas/      # Zod schemas
├── hooks/            # Custom React hooks
├── i18n/             # Internationalization
├── presentation/     # UI layer
│   ├── screens/      # Screen components
│   └── viewmodels/   # Screen logic (hooks)
├── providers/        # React context providers
├── stores/           # Zustand stores
└── styles/           # Global styles`;

export function Architecture() {
  return (
    <section id="architecture" className="py-20 md:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Clean <span className="text-gradient">Architecture</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Organized for scalability and maintainability. Each layer has a clear
            responsibility, making the codebase easy to understand and extend.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Architecture Layers */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-6">
              Layered Architecture
            </h3>
            {layers.map((layer, index) => (
              <div
                key={layer.name}
                className="glass rounded-xl p-4 flex items-center gap-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center shrink-0`}
                >
                  <span className="text-white font-bold text-lg">
                    {layer.name[0]}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{layer.name}</h4>
                  <p className="text-slate-400 text-sm">
                    {layer.items.join(" • ")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Folder Structure */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Project Structure
            </h3>
            <div className="glass rounded-2xl p-1">
              <div className="bg-slate-900/80 rounded-xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-slate-400 text-sm ml-2">
                    project structure
                  </span>
                </div>
                {/* Content */}
                <pre className="p-6 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
                  {folders}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
