import React , { useState } from 'react'
import Shimmer from './Shimmer';
import search from './search.svg';


export default function Movie() {
    const [query, setQuery] = useState("");
      const [movies, setMovies] = useState([]);
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState("");

    
      const searchMovies = async (e) => {
        e.preventDefault();
        if (!query) return;
        setLoading(true);
        setError("");
        try {
          const res = await fetch(
            `https://www.omdbapi.com/?s=${query}&apikey=9f733211`
          );
          const data = await res.json();
          console.log("OMDb response:", data);
    
          if (data.Response === "True") {
            setMovies(data.Search);
          } else {
            setError(data.Error);
            setMovies([]);
          }
        } catch (err) {
          console.error("Error fetching movies:", err);
          setError("Something went wrong!");
        } finally {
          setLoading(false);
        }
      };

  

  return (
    <div >
      <div className="search">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
          
        />

         <img src={search}  alt="search"    onClick={searchMovies}/>
      </div>

      {loading && <div className='spinner'> <br/> <Shimmer/></div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      <div  className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "2rem",
        }}
      >
        {movies.map((movie) => (
          <div className='card'
            key={movie.imdbID}
          >
            <img className='img-poster'
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }
              alt={movie.Title}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>{movie.Title}</h3>
            <h5>{movie.Type}</h5>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>


      
    </div>
  
  
 
  )
}
