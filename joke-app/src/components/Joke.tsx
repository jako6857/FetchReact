import React from "react";
import styles from "../styles/Joke.module.scss";

interface JokeType {
  setup: string;
  punchline: string;
}

interface JokeProps {
  joke: JokeType | null;
  onNewJoke: () => void;
}

const Joke: React.FC<JokeProps> = ({ joke, onNewJoke }) => {
  if (!joke) return <p>Loading...</p>;

  return (
    <div className={styles.jokeCard}>
      <p className={styles.setup}>{joke.setup}</p>
      {joke.punchline && <p className={styles.punchline}>{joke.punchline}</p>}
      <button onClick={onNewJoke}>Ny joke</button>
    </div>
  );
};

export default Joke;
