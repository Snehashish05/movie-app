import React, { useState } from 'react'
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import { searchMovies } from './services/movieService';

function App(){
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  
  const handleSearch = async(query) => {
    setError("");
    const result = await searchMovies(query);
    if(result.Response === "True"){
      setMovies(result.Search);
    } else {
      setMovies([]);
      setError(result.Error);
    }
  };

  return(
    <div className='app'>
      <h1>Movie App</h1>
      <SearchBar onSearch={handleSearch}/>

      {error && <p className='error'>{error}</p>}
      <div className='movie-list'>
        {movies.map((movie) => (
          <MovieCard key = {movie.imdbID} movie = {movie}/>
        ))}
      </div>
    </div>
  );
}

export default App
