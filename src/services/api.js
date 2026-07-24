const API_KEY = import.meta.env.VITE_TMDB_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

async function fetchData(endpoint){

    const response = await fetch(
        `${BASE_URL}${endpoint}?api_key=${API_KEY}`
    );

    const data = await response.json();

    return data.results;

}


export function getTrendingMovies(){

    return fetchData("/trending/movie/week");

}


export function getPopularMovies(){

    return fetchData("/movie/popular");

}


export function getPopularTVShows(){

    return fetchData("/tv/popular");

}


export function getTopRatedMovies(){

    return fetchData("/movie/top_rated");

}

export function getNowPlayingMovies() {
  return fetchData("/movie/now_playing");
}

export function getUpcomingMovies() {
  return fetchData("/movie/upcoming");
}

export async function getMovieDetails(id, type="movie"){


const response = await fetch(

`${BASE_URL}/${type}/${id}?api_key=${API_KEY}`

);


const data = await response.json();


return data;


}
export async function getMovieTrailer(id,type="movie"){


const response = await fetch(

`${BASE_URL}/${type}/${id}/videos?api_key=${API_KEY}`

);


const data = await response.json();


const trailer = data.results.find(

(video)=>

video.type==="Trailer" &&
video.site==="YouTube"

);


return trailer;


}
export async function searchMulti(query){

const response = await fetch(

`${BASE_URL}/search/multi?api_key=${API_KEY}&query=${query}`

);


const data = await response.json();


return data.results;

}