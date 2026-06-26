import { useRef, useState } from "react";

export default function BackgroundMusic() {

const audioRef=useRef();

const [playing,setPlaying]=useState(false);

const toggle=()=>{

if(!playing){

audioRef.current.play();

}else{

audioRef.current.pause();

}

setPlaying(!playing);

};

return(

<>

<audio
ref={audioRef}
loop
src="/music/song.mp3"
/>

<button
onClick={toggle}
style={{
position:"fixed",
bottom:"30px",
right:"30px",
zIndex:999,
padding:"15px 18px",
borderRadius:"50%",
border:"none",
background:"#ff4d88",
color:"white",
fontSize:"20px",
cursor:"pointer"
}}
>

{playing?"⏸":"🎵"}

</button>

</>

);

}