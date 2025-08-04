import React, { useEffect, useState } from "react";
import { addMovie, updateMovie } from "../store/movieSlice";
import { useDispatch, useSelector } from "react-redux";

const MovieInput = () => {
  const [newmovie, setnewmovie] = useState("");
  const dispatch = useDispatch();
  const movieBeignEdited = useSelector(
    (state) => state.computer.movieBeingEdited
  );

  // console.log(movieBeignEdited);

  const handleSubmit = () => {
    if (!newmovie) return;
    if (movieBeignEdited) {
      dispatch(updateMovie({ id: movieBeignEdited.id, newName: newmovie }));
    } else {
      dispatch(addMovie(newmovie));
    }
    setnewmovie("");
  };

  useEffect(() => {
    if (movieBeignEdited) {
      setnewmovie(movieBeignEdited.name);
    }
  }, [movieBeignEdited]);

  return (
    <div>
      <input value={newmovie} onChange={(e) => setnewmovie(e.target.value)} />
      <button onClick={handleSubmit}>Add Movie</button>
    </div>
  );
};

export default MovieInput;
