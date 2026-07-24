import { BrowserRouter, Routes, Route } from "react-router-dom";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Navbar from "./components/Navbar";
import "./App.css";
import Search from "./pages/Search";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
function App() {


  return (
    
    <BrowserRouter>
    <ScrollToTop />
<Navbar />

      <Routes>

<Route
path="/favorites"
element={<Favorites />}
/>
        <Route 
          path="/" 
          element={<Home />} 
        />
<Route

path="/search"

element={<Search />}

/>

        <Route 
          path="/movie/:id" 
          element={<MovieDetails />} 
        />


      </Routes>
<ScrollToTopButton />
<Footer />
    </BrowserRouter>

  );

}


export default App;