"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <span className="text-lg font-bold text-white">
            PHL<span className="text-blue-400">Boilerplate</span>
          </span>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/sponsors/pedrohbl03"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-pink-400 hover:text-pink-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Sponsor
            </a>
            <a
              href="https://github.com/pedrohbl03/phl-rn-boilerplate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://github.com/pedrohbl03/phl-rn-boilerplate/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              Issues
            </a>
            <a
              href="https://github.com/pedrohbl03/phl-rn-boilerplate/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              MIT License
            </a>
          </div>

          {/* Copyright */}
          <div className="text-slate-500 text-sm">
            © {currentYear} PHL. Open source forever.
          </div>
        </div>

        {/* Made with love */}
        <div className="mt-8 text-center text-slate-500 text-sm">
          Made with{" "}
          <span className="text-red-400">♥</span>{" "}
          for the React Native community
        </div>
      </div>
    </footer>
  );
}
