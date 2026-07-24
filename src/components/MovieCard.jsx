import { useNavigate } from "react-router-dom";
import { useContext } from "react";

import "./MovieCard.css";

import { FavoritesContext } from "../context/FavoritesContext";



function MovieCard({movie, showRemove=false}){


const navigate = useNavigate();


const {
removeFavorite
}=useContext(FavoritesContext);



const title = movie.title || movie.name;


const date = movie.release_date || movie.first_air_date;



const type = movie.media_type || 
(movie.first_air_date ? "tv" : "movie");





function handleRemove(e){

e.stopPropagation();

removeFavorite(movie.id);

}





return(


<div 


className="movie-card"


onClick={() => {

sessionStorage.setItem(

"scrollPosition",

window.scrollY

);

navigate(`/movie/${movie.id}`,{

state:{type}

});

}}

>





<img

src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}

alt={title}

/>





<h3>

{title}

</h3>





<p>

⭐ {movie.vote_average?.toFixed(1)}

</p>





<p>

{date}

</p>






{

showRemove && (


<button

className="remove-btn"

onClick={handleRemove}

>

✕ Remove

</button>


)

}



</div>


)


}


export default MovieCard;