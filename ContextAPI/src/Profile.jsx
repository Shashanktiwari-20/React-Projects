import React, { useContext } from "react";
import { UserThemeContext } from "./ThemeContext";

const Profile = () => {
  const { theme } = useContext(UserThemeContext);
  const isDark = theme === "dark";

  return (
    <main id="home" className={`relative min-h-[calc(100vh-80px)] overflow-hidden transition-all duration-500 ${isDark ? "bg-[#080808] text-white" : "bg-[#f5f5f5] text-black"}`}>
      <div className={`absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] ${isDark ? "bg-green-900/30" : "bg-green-300/40"}`}></div>

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2">

          <div id="about" className="order-2 lg:order-1">
            <p className={`mb-4 text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-green-400" : "text-green-700"}`}>Welcome to my world</p>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Winter
              <span className={`block ${isDark ? "text-green-500" : "text-green-700"}`}>Lord.</span>
            </h1>

            <p className={`mt-7 max-w-xl text-base leading-7 sm:text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              A quiet soul with a curious mind. Exploring ideas, building things, and finding beauty in the little details of life.
            </p>

            <div id="interests" className="mt-8 flex flex-wrap gap-3">
              {["Creative", "Explorer", "Reader", "Dreamer"].map((item) => (
                <span key={item} className={`rounded-full border px-4 py-2 text-sm font-medium transition hover:-translate-y-1 ${isDark ? "border-white/10 bg-white/5 text-gray-300 hover:bg-white/10" : "border-black/10 bg-black/5 text-gray-700 hover:bg-black/10"}`}>
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex gap-10">
              <div>
                <h3 className="text-2xl font-bold">24</h3>
                <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>Projects</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">12</h3>
                <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>Skills</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold">∞</h3>
                <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>Ideas</p>
              </div>
            </div>

            <div id="contact" className="mt-10">
              <button className={`rounded-xl px-7 py-3 font-semibold transition duration-300 hover:-translate-y-1 ${isDark ? "bg-white text-black hover:bg-green-400" : "bg-black text-white hover:bg-green-700"}`}>
                Explore Profile →
              </button>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="group relative">
              <div className={`absolute -inset-4 rounded-[2rem] opacity-40 blur-2xl transition duration-500 group-hover:opacity-70 ${isDark ? "bg-green-800" : "bg-green-300"}`}></div>

              <div className={`relative overflow-hidden rounded-[2rem] border p-3 shadow-2xl backdrop-blur-xl transition duration-500 group-hover:-translate-y-2 ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-white/70"}`}>
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <img src="https://i.pinimg.com/736x/7e/1b/6c/7e1b6c954c6e64975553ac290fda9eac.jpg" alt="Winter Lord" className="h-[420px] w-[300px] object-cover transition duration-700 group-hover:scale-105 sm:h-[500px] sm:w-[350px]" />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 pt-20">
                    <p className="text-sm text-gray-300">The Winter Lord</p>
                    <h2 className="mt-1 text-2xl font-bold text-white">Stay curious.</h2>
                  </div>
                </div>
              </div>

              <div className={`absolute -bottom-5 -left-5 rounded-2xl border px-5 py-3 shadow-xl backdrop-blur-xl ${isDark ? "border-white/10 bg-black/80" : "border-black/10 bg-white/90"}`}>
                <p className="text-xs text-gray-500">Current mood</p>
                <p className="font-semibold">❄️ Chilling</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default Profile;