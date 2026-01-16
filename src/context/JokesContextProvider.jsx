import { useState, useEffect } from "react";
import JokesContext from "./jokesContext";

const JokesContextProvider = ({ children }) => {
  const [joke, setJoke] = useState(null);

  const getJoke = async () => {
    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );
      const data = await response.json();
      console.log("Fetched joke:", data);
      setJoke(data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    }
  };

  useEffect(() => {
    (() => {
      getJoke();
    })();
  }, []);

  return (
    <JokesContext.Provider value={{ joke, getJoke }}>
      {children}
    </JokesContext.Provider>
  );
};

export default JokesContextProvider;
