import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Architecture } from "@/components/Architecture";
import { TechStack } from "@/components/TechStack";
import { GetStarted } from "@/components/GetStarted";
import { Sponsor } from "@/components/Sponsor";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-500/30 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-400/20 rounded-full blur-[100px]" />
      </div>

      <Header />
      <Hero />
      <Features />
      <Architecture />
      <TechStack />
      <GetStarted />
      <Sponsor />
      <Footer />
    </main>
  );
}
