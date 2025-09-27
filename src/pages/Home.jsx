//This will display a list of all of the movies
//{const movies = []} is an array that is going to hold all our movies, we are going to display a movie card for each one of those
//.map is used to dynamically render an array of values
//The {.map} function is going to iterate over all our movies/values in our array
//State is something where once it's updated, the component will change and re-render itself to show the new state.
//After importing the useState from React you define a piece of state that can handle, a logic or state that is happening in our component
//When a state changes, the entire component is reran/rerendered
//We are using a an API to grab movies so we do not have to just type them out
import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/Api";
import "../css/Home.css"

function Home(){
    const[searchQuery, setSearchQuery] = useState("")  //This is the state
    const[movies, setMovies] = useState([]);
    const[error, setError] = useState(null);
    const[loading, setLoading] = useState(true)

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            }catch (err) {
                console.log(err)
                setError("Failed to load movies...")
            }
            finally{
                setLoading(false)
            }
        }

        loadPopularMovies()
    }, []) 


    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return
        if(loading) return

        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }catch(err){
            console.log(err)
            setError("Failed to search movies...")
        }finally{
            setLoading(false)
        }
    };

    return(
        <div className="Home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search for movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e)=> setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

             {error && <div className="error-message">{error}</div>}

                {loading? (
                    <div className="loading">Loading...</div>
                ) : (
                    <div className="movies-grid">
                        {movies.map((movie)=> (
                            <MovieCard movie={movie} key={movie.id} />
                            ))}
                    </div>
                )}
        </div>
    );
}
export default Home