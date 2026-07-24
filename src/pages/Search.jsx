import { useState } from "react";

import { searchMulti } from "../services/api";

import MovieCard from "../components/MovieCard";


function Search(){


const [query,setQuery]=useState("");

const [results,setResults]=useState([]);




async function handleSearch(){


if(!query.trim()) return;



const data = await searchMulti(query);


setResults(data);



}





return(


<div className="search-page">



<h1>
🔍 Search CineVerse
</h1>




<div className="search-box">


<input

type="text"

placeholder="Search movies and TV shows..."

value={query}

onChange={(e)=>setQuery(e.target.value)}

/>



<button

onClick={handleSearch}

>

Search

</button>



</div>





<div className="search-results">


{

results

.filter(item=>item.poster_path)

.map((movie)=>(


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


export default Search;