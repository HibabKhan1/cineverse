import { useContext } from "react";

import { FavoritesContext } from "../context/FavoritesContext";

import MovieCard from "../components/MovieCard";


function Favorites(){


const { favorites } = useContext(FavoritesContext);



return(


<div className="favorites-page">


{

favorites.length === 0 ?


<div className="empty-watchlist">


<h1>
🌌 Your CineVerse is Empty
</h1>


<p>
Explore movies and dramas, then save your favorites here.
</p>


</div>


:


<>


<div className="favorites-header">


<h1>
🎬 Your CineVerse Collection
</h1>


<p>
Your personal universe of stories.
</p>


</div>



<div className="favorites-container">


{

favorites.map((movie)=>(


<MovieCard

key={movie.id}

movie={movie}

showRemove={true}

/>


))


}


</div>


</>


}



</div>


)


}


export default Favorites;