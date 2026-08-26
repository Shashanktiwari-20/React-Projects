import React, { createContext, useState } from "react";

export const UserThemeContext = createContext();

const ThemeContext = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  const ToggleTheme = () => {
    setTheme((prevTheme) => prevTheme === "dark" ? "light" : "dark");
  };

  return (
    <UserThemeContext.Provider value={{ theme, ToggleTheme }}>
      {children}
    </UserThemeContext.Provider>
  );
};

export default ThemeContext;