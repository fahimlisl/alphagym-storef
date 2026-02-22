import { useEffect, useState } from "react";

export default function Landing() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,0,0,0.25),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(255,200,0,0.2),transparent_40%)] animate-pulse" />

      <div className="absolute -top-32 -left-32 sm:-top-40 sm:-left-40 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-red-600/20 blur-[140px] sm:blur-[160px] rounded-full" />
      <div className="absolute -bottom-32 -right-32 sm:-bottom-40 sm:-right-40 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-yellow-500/20 blur-[140px] sm:blur-[160px] rounded-full" />

      <div className="relative z-10 text-center w-full max-w-5xl">

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent animate-[pulse_3s_ease-in-out_infinite]">
          ALPHA GYM
        </h1>

        <p className="text-red-500 tracking-[0.3em] sm:tracking-[0.5em] mt-3 sm:mt-4 text-[10px] sm:text-xs md:text-sm uppercase">
          Official Store
        </p>

        <div className="mt-6 sm:mt-8 h-[2px] w-20 sm:w-32 mx-auto bg-gradient-to-r from-transparent via-red-600 to-transparent" />

        <div className="mt-10 sm:mt-14 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-16 shadow-[0_0_60px_rgba(255,0,0,0.15)] transition-all duration-500 hover:shadow-[0_0_120px_rgba(255,0,0,0.35)]">

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold">
            🚧 Launching Soon{dots}
          </h2>

          <p className="mt-5 sm:mt-6 text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
            We’re building something elite.
            <br />
            Premium supplements.
            <br />
            Performance gear.
            <br />
            Apparel engineered for champions.
          </p>

          <div className="mt-8 sm:mt-10">
            <button className="w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-4 bg-red-600 rounded-full font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 hover:bg-red-700 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,0,0,0.6)]">
              Get Notified
            </button>
          </div>

        </div>

        <p className="mt-10 sm:mt-12 text-gray-500 text-xs sm:text-sm">
          store.alphagym.fit © {new Date().getFullYear()}
        </p>

      </div>
    </div>
  );
}