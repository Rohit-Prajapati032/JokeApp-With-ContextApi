import JokeApp from "./Pages/JokeApp";
import JokesContextProvider from "./context/JokesContextProvider";
import "./App.css";
const App = () => {
  return (
    <JokesContextProvider>
      <JokeApp />
    </JokesContextProvider>
  );
};

export default App;
