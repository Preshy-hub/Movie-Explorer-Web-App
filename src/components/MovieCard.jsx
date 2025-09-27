//Components specifically for displaying a movie
//The prop {movie} is going to contain information about the movie
//div is our root component
//In HTML, class is used to label elements so CSS can style them. in React (JSX), you cannot use the word class because class is already a keyword, so we use className.
//onClick = Hey React, run this function when the user clicks.
//Create a function for the button, everything in the function will run once the button is clicked
//The element that have the movie thing are in the braces because we want to be able to get them from our prop {movie}
// if we want to export this file in another file we use the export default then our function name.
import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"

function MovieCard({movie}){
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite =isFavorite(movie.id)

    function onFavoriteClick(e){
        e.preventDefault()
        if(favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }


    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title}/>
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                        {favorite ? "❤️" : "🤍"}
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}

export default MovieCard