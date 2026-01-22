"use client";

// SVG icons for technologies that don't have reliable external URLs
const NativeWindIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    <path d="M12 6C9.33 6 7.5 7.33 6.5 10c1-2.67 2.83-3.5 5.5-2.5.96.36 1.65 1.05 2.41 1.82C15.91 10.84 17.66 12.5 21 12.5c2.67 0 4.5-1.33 5.5-4-1 2.67-2.83 3.5-5.5 2.5-.96-.36-1.65-1.05-2.41-1.82C17.09 7.66 15.34 6 12 6zM6 12.5c-2.67 0-4.5 1.33-5.5 4 1-2.67 2.83-3.5 5.5-2.5.96.36 1.65 1.05 2.41 1.82C9.91 17.34 11.66 19 15 19c2.67 0 4.5-1.33 5.5-4-1 2.67-2.83 3.5-5.5 2.5-.96-.36-1.65-1.05-2.41-1.82C11.09 14.16 9.34 12.5 6 12.5z" fill="#38BDF8"/>
  </svg>
);

const ZodIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    <path d="M19.088 2.477L24 7.606 12.521 20.485l-.925 1.038L0 7.559l5.108-5.082h13.98zm-17.434 5.2l6.934-4.003H5.601L1.619 7.636l.035.041zm12.117-4.003L3.333 10.267l8.222 9.202 10.39-11.992-8.174-5.803zm5.696.063l-5.212 3.525 5.179 3.675 1.858-2.063c.397-.467.59-.86.59-1.243a1.588 1.588 0 00-.591-1.096l-1.824-2.798z" fill="#3E67B1"/>
  </svg>
);

// Text-only icon for MMKV
const MMKVIcon = () => (
  <div className="w-full h-full flex items-center justify-center">
    <span className="text-xl font-bold text-purple-400">M</span>
  </div>
);

const technologies = [
  {
    name: "React Native",
    version: "0.81",
    logo: "https://reactnative.dev/img/header_logo.svg",
    icon: null,
  },
  {
    name: "Expo",
    version: "SDK 54",
    logo: "/expo-go-app.svg",
    icon: null,
  },
  {
    name: "TypeScript",
    version: "5.9",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
    icon: null,
  },
  {
    name: "Zustand",
    version: "5.0",
    logo: "https://repository-images.githubusercontent.com/180328715/fca49300-e7f1-11ea-9f51-cfd949b31560",
    icon: null,
  },
  {
    name: "React Query",
    version: "5.x",
    logo: "https://raw.githubusercontent.com/TanStack/query/main/media/emblem-light.svg",
    icon: null,
  },
  {
    name: "NativeWind",
    version: "4.x",
    logo: null,
    icon: NativeWindIcon,
  },
  {
    name: "MMKV",
    version: "4.x",
    logo: null,
    icon: MMKVIcon,
  },
  {
    name: "Zod",
    version: "3.x",
    logo: null,
    icon: ZodIcon,
  },
];

export function TechStack() {
  return (
    <section id="tech-stack" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Built with <span className="text-gradient">Modern Tech</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Carefully selected technologies that work great together. All actively
            maintained and production-tested.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group glass glass-hover rounded-2xl p-6 text-center cursor-default"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center p-3 group-hover:scale-110 transition-transform">
                {tech.icon ? (
                  <tech.icon />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={tech.logo!}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
              </div>
              <h3 className="text-white font-semibold mb-1">{tech.name}</h3>
              <span className="text-slate-400 text-sm">{tech.version}</span>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 glass rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">React 19</div>
              <p className="text-slate-400">Latest React with concurrent features</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">Reanimated 4</div>
              <p className="text-slate-400">Smooth 60fps animations</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">i18next</div>
              <p className="text-slate-400">Full internationalization support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
