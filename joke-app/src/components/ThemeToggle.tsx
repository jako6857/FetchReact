import React from "react";
import styles from "../styles/ThemeToggle.module.scss";

interface ThemeToggleProps {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, setTheme }) => {
  return (
    <button
      className={`${styles.toggle} ${styles[theme]}`}
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? " Dark Mode" : " Light Mode"}
    </button>
  );
};

export default ThemeToggle;
