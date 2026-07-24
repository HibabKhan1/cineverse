import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import {
  getMovieDetails,
  getMovieTrailer
} from "../services/api";
import MovieSkeleton from "../components/MovieSkeleton";

function MovieDetails(){

const {
favorites,
addFavorite,
removeFavorite
}=useContext(FavoritesContext);
const location = useLocation();

const navigate = useNavigate();

const type = location.state?.type || "movie";


const { id } = useParams();


const [movie,setMovie] = useState(null);

const [trailer,setTrailer] = useState(null);




useEffect(()=>{


async function loadMovie(){


const movieData = await getMovieDetails(id,type);

setMovie(movieData);



const trailerData = await getMovieTrailer(id,type);

setTrailer(trailerData);


}


loadMovie();


},[id,type]);





if(!movie){

return <MovieSkeleton />;

}




return(

<>


<button

className="back-btn"

onClick={()=>navigate(-1)}

>

← Back

</button>





<div

className="movie-details"

style={{

backgroundImage:

`linear-gradient(
to right,
rgba(7,11,26,0.95),
rgba(7,11,26,0.75)
),
url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`

}}

>





<img

src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}

alt={movie.title || movie.name}

/>






<div className="details-content">





<h1>

{movie.title || movie.name}

</h1>





<div className="movie-info">


<span>

⭐ {movie.vote_average?.toFixed(1)}

</span>


<span>

🔥 {movie.popularity?.toFixed(0)}

</span>


<span>

📅 {movie.release_date || movie.first_air_date}

</span>


</div>







<h2>

Story

</h2>



<p>

{movie.overview}

</p>







<h2>

Genres

</h2>



<p>


{

movie.genres?.map((genre)=>(


<span key={genre.id}>

{genre.name}{" "}

</span>


))

}


</p>







<div className="details-buttons">





{

trailer && (


<button

className="watch-btn"

onClick={()=>{


window.open(

`https://www.youtube.com/watch?v=${trailer.key}`,

"_blank"

)


}}


>

▶ Watch Trailer

</button>


)


}





<button

className="list-btn"

onClick={()=>{


const exists = favorites.find(
(item)=>item.id === movie.id
);



if(exists){

removeFavorite(movie.id);

}

else{

addFavorite(movie);

}



}}

>


{

favorites.some(
(item)=>item.id === movie.id
)

?

"✓ Added"

:

"❤️ My List"

}


</button>




</div>







</div>





</div>



</>


)


}



export default MovieDetails;