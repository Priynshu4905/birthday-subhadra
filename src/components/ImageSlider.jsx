import { useEffect, useState } from "react";
import "./ImageSlider.css";

const images=[

"/images/IMG_0108.jpg",
"/images/IMG_0139.JPG.jpeg",
"/images/IMG_0192.JPG.jpeg",
"/images/IMG_0548.JPG.jpeg",
"/images/IMG_0569.jpg",
"/images/IMG_0570.jpg",
"/images/IMG_0914.JPG.jpeg",
"/images/IMG_0927.JPG.jpeg",
"/images/IMG_0997.jpg",
"/images/IMG_1012.JPG.jpeg",
"/images/IMG_2697.JPG.jpeg",
"/images/IMG_2698.JPG.jpeg",
"/images/IMG_2714.JPG.jpeg",
"/images/IMG_2813.jpg",
"/images/IMG_2825.jpg",
"/images/IMG_5126.jpg",
"/images/IMG_5409.JPG.jpeg",
"/images/IMG_5459.jpg",
"/images/IMG_9238.jpg",
"/images/IMG_9262.jpg",

];

export default function ImageSlider(){

const [index,setIndex]=useState(0);

useEffect(()=>{

const timer=setInterval(()=>{

setIndex(prev=>(prev+1)%images.length);

},3000);

return()=>clearInterval(timer);

},[]);

return(

<div className="slider">

<img
src={images[index]}
alt=""
/>

</div>

);

}