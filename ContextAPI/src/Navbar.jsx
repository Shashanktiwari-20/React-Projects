import React, { useContext, useState } from "react";
import { UserThemeContext } from "./ThemeContext";

const Navbar = () => {
  const { theme, ToggleTheme } = useContext(UserThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === "dark";

  return (
    <nav className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-500 ${isDark ? "border-white/10 bg-gradient-to-r from-green-900 from-0% via-green-950 via-5% to-black to-90% text-white" : "border-black/10 bg-white/70 text-black"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${isDark ? "bg-white text-black" : "bg-black text-white"}`}>W</div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Winter Lord</h1>
            <p className={`hidden text-xs sm:block ${isDark ? "text-gray-400" : "text-gray-500"}`}>Personal Profile</p>
          </div>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="text-sm font-medium transition hover:opacity-60">Home</a>
          <a href="#about" className="text-sm font-medium transition hover:opacity-60">About</a>
          <a href="#interests" className="text-sm font-medium transition hover:opacity-60">Interests</a>
          <a href="#contact" className="text-sm font-medium transition hover:opacity-60">Contact</a>

          <button onClick={ToggleTheme} className={`relative flex h-10 w-20 items-center rounded-full p-1 transition-all duration-300 ${isDark ? "bg-white/10" : "bg-black/10"}`}>
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm shadow-md transition-transform duration-300 ${isDark ? "translate-x-10 bg-white text-black" : "translate-x-0 bg-black text-white"}`}>
              {isDark ? "☀️" : "🌙"}
            </div>
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button onClick={ToggleTheme} className={`flex h-10 w-10 items-center justify-center rounded-full ${isDark ? "bg-white/10" : "bg-black/10"}`}>{isDark ? "☀️" : "🌙"}</button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">{menuOpen ? "✕" : "☰"}</button>
        </div>
      </div>

      {menuOpen && (
        <div className={`border-t px-6 py-5 md:hidden ${isDark ? "border-white/10 bg-black" : "border-black/10 bg-white"}`}>
          <div className="flex flex-col gap-5">
            <a href="#home" onClick={() => setMenuOpen(false)} className="font-medium">Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="font-medium">About</a>
            <a href="#interests" onClick={() => setMenuOpen(false)} className="font-medium">Interests</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;