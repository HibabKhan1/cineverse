import { useEffect, useState, useContext } from "react";

import "./Hero.css";

import { getMovieTrailer } from "../services/api";

import { FavoritesContext } from "../context/FavoritesContext";



function Hero({movie}) {


const [trailer,setTrailer] = useState(null);


const {
favorites,
addFavorite,
removeFavorite

}=useContext(FavoritesContext);




const type = movie?.media_type || 
(movie?.first_air_date ? "tv" : "movie");





useEffect(()=>{


if(!movie) return;



async function loadTrailer(){


const data = await getMovieTrailer(
movie.id,
type
);


setTrailer(data);


}


loadTrailer();



},[movie]);





if(!movie) return null;





const backgroundImage =

`https://image.tmdb.org/t/p/original${movie.backdrop_path}`;





function handleFavorite(){


const exists = favorites.find(

(item)=>item.id === movie.id

);



if(exists){


removeFavorite(movie.id);


}

else{


addFavorite({

...movie,

media_type:type


});


}


}





const isAdded = favorites.some(

(item)=>item.id === movie.id

);





return (



<div

className="hero"

style={{

backgroundImage:

`linear-gradient(

to right,

rgba(0,0,0,0.9),

rgba(0,0,0,0.4)

),

url(${backgroundImage})`

}}


>



<div className="hero-content">



<h2>

🔥 Featured Pick of the Week

</h2>




<h1>

{movie.title || movie.name}

</h1>





<p>

{movie.overview}

</p>





<div className="hero-buttons">





{

trailer && (


<button

className="watch-btn"

onClick={()=>{


window.open(

`https://youtube.com/watch?v=${trailer.key}`,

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

onClick={handleFavorite}

>


{

isAdded

?

"✓ Added"

:

"+ My List"

}


</button>





</div>




</div>



</div>



)


}



export default Hero;