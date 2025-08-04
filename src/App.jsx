import "./App.css";
import MovieInput from "./components/MovieInput";
import MovieList from "./components/MovieList";

function App() {
  return (
    <div className="main">
      <MovieInput />
      <MovieList />
    </div>
  );
}

export default App;
