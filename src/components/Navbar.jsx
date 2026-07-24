import { Link } from "react-router-dom";
import "./Navbar.css";


function Navbar(){


return(

<nav>


<h2>
CineVerse 🎬
</h2>


<div className="nav-links">


<Link to="/">
🏠 Home
</Link>


<Link to="/favorites">
❤️ My List
</Link>


</div>


</nav>

)


}


export default Navbar;