"use client";

import { useState } from "react";

const installCommands = {
  npm: "npx create-expo-app -t phl-rn-boilerplate my-app",
  yarn: "yarn create expo-app -t phl-rn-boilerplate my-app",
  pnpm: "pnpm create expo-app -t phl-rn-boilerplate my-app",
};

export function GetStarted() {
  const [packageManager, setPackageManager] = useState<"npm" | "yarn" | "pnpm">("npm");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(installCommands[packageManager]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="get-started" className="py-20 md:py-32 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get Started in <span className="text-gradient">Seconds</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            One command to scaffold your new React Native project with everything
            pre-configured and ready to go.
          </p>
        </div>

        {/* Install Command */}
        <div className="glass rounded-2xl p-1 mb-8">
          <div className="bg-slate-900/80 rounded-xl overflow-hidden">
            {/* Package Manager Selector */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 flex items-center justify-center gap-2">
                {(["npm", "yarn", "pnpm"] as const).map((pm) => (
                  <button
                    key={pm}
                    onClick={() => setPackageManager(pm)}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                      packageManager === pm
                        ? "bg-blue-500/20 text-blue-400"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
                title="Copy to clipboard"
              >
                {copied ? (
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
            </div>
            {/* Command */}
            <div className="p-6 font-mono text-sm md:text-base">
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-green-400">$</span>
                <span className="text-white">{installCommands[packageManager]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              step: "1",
              title: "Create Project",
              description: "Run the command above to scaffold your new project",
            },
            {
              step: "2",
              title: "Start Developing",
              description: "Run npm start and open on your device or simulator",
            },
            {
              step: "3",
              title: "Ship to Production",
              description: "Build and deploy with EAS Build in minutes",
            },
          ].map((item) => (
            <div key={item.step} className="glass rounded-xl p-6 text-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://github.com/pedrohbl03/phl-rn-boilerplate"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              View on GitHub
            </a>
            <a
              href="https://github.com/pedrohbl03/phl-rn-boilerplate/blob/main/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass glass-hover text-white font-semibold text-lg"
            >
              Read Documentation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
