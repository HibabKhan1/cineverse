import MovieCard from "./MovieCard";


function MovieRow({title, movies}){


return(

<div className="movie-row">


<h2>
{title}
</h2>



<div className="row-container">


{
movies.map((movie)=>(
<MovieCard 
key={movie.id}
movie={movie}
/>
))
}



</div>


</div>

)

}


export default MovieRow;
