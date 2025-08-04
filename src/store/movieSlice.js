import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  movies: [
    { id: "1", name: "interstellar" },
    { id: "2", name: "harry potter" },
  ],
  movieBeingEdited: null,
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addMovie: (state, action) => {
      const newMovie = {
        id: state.movies[state.movies.length - 1] + 1,
        name: action.payload,
      };
      state.movies.push(newMovie);
    },

    removeMovie: (state, action) => {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload
      );
    },

    setMovieBeingEdited: (state, action) => {
      const movie = state.movies.find((m) => m.id === action.payload);

      state.movieBeingEdited = movie || null;
    },

    updateMovie: (state, action) => {
      const { id, newName } = action.payload;
      const movie = state.movies.find((m) => m.id === id);
      if (movie) {
        movie.name = newName;
        state.movieBeingEdited = null;
      }
    },
  },
});

export const { addMovie, removeMovie, editMovie, setMovieBeingEdited ,updateMovie} =
  movieSlice.actions;
export default movieSlice.reducer;
