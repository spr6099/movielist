import React from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { removeMovie ,setMovieBeingEdited} from "../store/movieSlice";


const MovieList = () => {
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.computer.movies);

  const handleRemove = (id) => {
    dispatch(removeMovie(id));
  };

  const handleEdit = (id) => {
    dispatch(setMovieBeingEdited(id));
  };

  
  return (
    <div className="MovieList">
      <h3>MovieList</h3>
      {movies.map((movie) => (
        <div key={movie.id} className="movie-item">
          {" "}
          {movie.name}
          <button onClick={() => handleRemove(movie.id)}>X</button>
          <button onClick={() => handleEdit(movie.id)}>Edit</button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
