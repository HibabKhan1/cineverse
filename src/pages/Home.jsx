import { useEffect, useState } from "react";

import MovieRow from "../components/MovieRow";
import Hero from "../components/Hero";

import {
  getTrendingMovies,
  getPopularMovies,
  getPopularTVShows,
  getTopRatedMovies,
  getNowPlayingMovies,
  searchMulti,
} from "../services/api";

function Home() {

  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [newMovies, setNewMovies] = useState([]);

  useEffect(() => {

    async function loadMovies() {

      const trendingData = await getTrendingMovies();
      const popularData = await getPopularMovies();
      const tvData = await getPopularTVShows();
      const topRatedData = await getTopRatedMovies();
      const newMoviesData = await getNowPlayingMovies();

      setTrending(trendingData);
      setPopular(popularData);
      setTvShows(tvData);
      setTopRated(topRatedData);
      setNewMovies(newMoviesData);

    }

    loadMovies();

  }, []);
  useEffect(()=>{

  const savedPosition = sessionStorage.getItem("scrollPosition");

  if(savedPosition){

  setTimeout(()=>{

  window.scrollTo({

  top:Number(savedPosition),

  behavior:"instant"

  });

  sessionStorage.removeItem("scrollPosition");

  },100);

  }

  },[]);


  async function handleSearch(value) {

    setQuery(value);

    if (value.trim() === "") {

      setSearchResults([]);
      return;

    }

    const data = await searchMulti(value);

    setSearchResults(

      data.filter((item) => item.poster_path)

    );

  }

  return (

    <div className="home">

      <h1>
        Your Universe of Movies & Stories 🎬
      </h1>

      <p>
        Explore trending movies, unforgettable dramas, and hidden gems from around the world.
      </p>

      <div className="search-container">

        <input
          type="text"
          placeholder="🔍 Search movies and TV shows..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />

      </div>

      {

        query ? (

          <>

            <h2 className="search-heading">
              Results for <span>"{query}"</span>
            </h2>

            {

              searchResults.length > 0 ? (

                <MovieRow
                  movies={searchResults}
                />

              ) : (

                <div className="no-results">

                  <h2>
                    😔 Nothing found
                  </h2>

                  <p>
                    Try searching for another movie or TV show.
                  </p>

                </div>

              )

            }

          </>

        ) : (

          <>

            <Hero movie={trending[0]} />

            <MovieRow
              title="🔥 Trending This Week"
              movies={trending}
            />

            <MovieRow
              title="⭐ Top Rated Movies"
              movies={topRated}
            />

            <MovieRow
              title="🎬 New Releases"
              movies={newMovies}
            />

            <MovieRow
              title="🏆 Popular Movies"
              movies={popular}
            />

            <MovieRow
              title="📺 Popular TV Shows"
              movies={tvShows}
            />

          </>

        )

      }

    </div>

  );

}

export default Home;