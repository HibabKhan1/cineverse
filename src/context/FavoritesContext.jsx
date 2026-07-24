import { createContext, useState, useEffect } from "react";


export const FavoritesContext = createContext();



export function FavoritesProvider({children}){


const [favorites,setFavorites] = useState(()=>{


const saved = localStorage.getItem("favorites");


return saved ? JSON.parse(saved) : [];


});



useEffect(()=>{


localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);


},[favorites]);





function addFavorite(movie){


setFavorites((prev)=>{


const alreadyAdded = prev.find(
(item)=>item.id === movie.id
);



if(alreadyAdded){

return prev;

}



return [...prev,movie];


});


}




function removeFavorite(id){


setFavorites((prev)=>

prev.filter(
(movie)=>movie.id !== id
)

);


}




return(

<FavoritesContext.Provider

value={{
favorites,
addFavorite,
removeFavorite
}}

>

{children}


</FavoritesContext.Provider>


)


}