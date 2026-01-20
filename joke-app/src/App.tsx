import { useState, useEffect } from "react";
import Joke from "./components/Joke";
import CategorySelector from "./components/CategorySelector";
import ThemeToggle from "./components/ThemeToggle";
import styles from "./styles/App.module.scss";

interface JokeType {
  setup: string;
  punchline: string;
}

function App() {
  const [joke, setJoke] = useState<JokeType | null>(null);
  const [category, setCategory] = useState("random");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const fetchJoke = async () => {
    try {
      const cat = category === "random" ? "Any" : category;
      const url = `https://v2.jokeapi.dev/joke/${cat}?type=single`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.error) {
        throw new Error(data.message || "API error");
      }
      setJoke({ setup: data.joke, punchline: "" });
    } catch (error) {
      console.error("Failed to fetch joke:", error);
      setJoke(null);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, [category]);

  return (
    <div className={styles.app}>
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <h1>😂 Joke App</h1>
      <CategorySelector setCategory={setCategory} />
      <Joke joke={joke} onNewJoke={fetchJoke} />
    </div>
  );
}

export default App;
