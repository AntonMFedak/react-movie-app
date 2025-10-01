import React, { useState, useEffect } from 'react'
import Search from './components/Search'
import Spinner from './components/Spinner'
import MovieCard from './components/MovieCard'

const API_BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('') // State to hold the search term
  const [errorMessage, setErrorMessage] = useState('') // State to hold error messages
  const [movieList, setMovieList] = useState([]) // State to hold the list of movies
  const [isLoading, setIsLoading] = useState(false); // State to indicate if a search is in progress

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage(''); // Clear previous error messages

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) throw new Error('Network response was not ok')
      
      const data = await response.json();
      
      if(data.response === 'False'){
        setErrorMessage(data.error || 'Failed to fetch Movies');
        setMovieList([]); // Clear movie list on error
      }
      setMovieList(data.results || []); // Update movie list with fetched data

    } catch (error){
      console.error('Error fetching movies:', error);
      setErrorMessage('Failed to fetch movies. Please try again later.');
    } finally{
      setIsLoading(false); // Reset loading state
    }
  }

  useEffect(() => {
    fetchMovies(searchTerm); // Fetch movies when the component mounts or searchTerm changes
  }, [searchTerm])

  return (
    <main>
      <div className='pattern'/>

      <div className='wrapper'>
        <img src="./hero.png" alt="Hero Banner" />

        <header>
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without Hassle</h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} /> // Pass state and setter to Search component as props
        </header>

        <section className="all-movies">
          <h2 className='mt-40px'>All Movies</h2>
          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )} // Display error message if exists
        </section>

      </div>
    </main>
  )
}

export default App



