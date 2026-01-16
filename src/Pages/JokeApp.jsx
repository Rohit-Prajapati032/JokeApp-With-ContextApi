import { useContext } from "react";
import JokesContext from "../context/jokesContext";

const JokeApp = () => {
  const { joke, getJoke } = useContext(JokesContext);
  return (
    <div className="app">
      <div className="joke-card">
        <h1 className="title">😂 Joke Generator</h1>

        <div className="joke-box">
          <p className="setup">{joke?.setup}</p>
          <p className="punchline">{joke?.punchline}</p>
        </div>

        <button className="btn" onClick={getJoke}>
          Get New Joke
        </button>
      </div>
    </div>
  );
};

export default JokeApp;
