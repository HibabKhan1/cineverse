import { useEffect, useState } from "react";

function ScrollToTopButton(){

const [showButton,setShowButton] = useState(false);

useEffect(()=>{

function handleScroll(){

if(window.scrollY > 500){

setShowButton(true);

}else{

setShowButton(false);

}

}

window.addEventListener("scroll",handleScroll);

return ()=>window.removeEventListener("scroll",handleScroll);

},[]);

function scrollTop(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

return(

<>

{

showButton && (

<button

className="scroll-top-btn"

onClick={scrollTop}

>

⬆

</button>

)

}

</>

);

}

export default ScrollToTopButton;