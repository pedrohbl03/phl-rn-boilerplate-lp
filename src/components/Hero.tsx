"use client";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-imagem.png" 
          alt="" 
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 via-transparent to-slate-900/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Logo Animation */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/50 animate-float border-2 border-white/20">
              <img 
                src="/logo.png" 
                alt="PHL Boilerplate" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-slate-200">
              Production Ready • Open Source
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Build Mobile Apps
            <br />
            <span className="text-gradient">10x Faster</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A production-ready React Native boilerplate with{" "}
            <span className="text-blue-400">Expo</span>,{" "}
            <span className="text-blue-400">TypeScript</span>,{" "}
            <span className="text-blue-400">Zustand</span>, and modern
            architecture. Start shipping features, not boilerplate.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#get-started"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105"
            >
              Get Started Free
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass glass-hover text-white font-semibold text-lg"
            >
              Explore Features
            </a>
          </div>

          {/* Terminal Command */}
          <div className="relative max-w-3xl mx-auto">
            <div className="rounded-2xl p-1 bg-black/40 backdrop-blur-xl border border-white/10">
              <div className="bg-slate-900/90 rounded-xl overflow-hidden">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-slate-400 text-sm ml-2">terminal</span>
                </div>
                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm text-left">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-green-400">$</span>
                    <span className="text-white">
                      npx create-expo-app -t phl-rn-boilerplate my-app
                    </span>
                  </div>
                  <div className="mt-3 text-slate-500">
                    <p>Creating your app...</p>
                    <p className="text-green-400 mt-1">
                      ✓ Project created successfully!
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 mt-4">
                    <span className="text-green-400">$</span>
                    <span className="text-white">cd my-app && npm start</span>
                  </div>
                  <div className="mt-3 text-slate-500">
                    <p className="text-blue-400">
                      › Press a │ open Android
                    </p>
                    <p className="text-blue-400">
                      › Press i │ open iOS simulator
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-4xl mx-auto">
            {[
              { value: "10+", label: "Built-in Features" },
              { value: "100%", label: "TypeScript" },
              { value: "< 5min", label: "Setup Time" },
              { value: "Free", label: "Forever" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-xl bg-black/30 backdrop-blur-md border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
