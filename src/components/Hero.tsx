import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-slate-900" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="space-y-8">
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            <span className="block text-white">Flux</span>
            <span className="block bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Studio
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto">
            Crafting digital experiences that transcend expectations
          </p>

          <button className="group mt-12 px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-black font-medium rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-3 mx-auto">
            <span>Start Your Journey</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400/30 rounded-full p-1">
          <div className="w-1.5 h-3 bg-cyan-400 rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  );
}
