import {useEffect,useState} from "react";


export default function Boot({finish}){


const lines=[

"Initializing KomiOS BIOS v2.0",

"Checking CPU ........ OK",

"Checking Memory ..... OK",

"Checking Storage .... OK",

"Loading NixOS unstable",

"Starting Hyprland compositor",

"Loading Home Manager",

"Starting Fish shell",

"Connecting services",

"System ready ✓"

];



const [output,setOutput]=useState([]);





useEffect(()=>{


let i=0;


let timer=setInterval(()=>{


setOutput(prev=>[

...prev,

lines[i]

]);


i++;



if(i===lines.length){


clearInterval(timer);


setTimeout(()=>{


finish();


},1200);


}


},500);



return()=>clearInterval(timer);



},[]);







return (


<div

className="
h-screen
bg-black
text-green-400
font-mono
p-10
"

>


{

output.map((x,i)=>(

<p key={i}>
&gt; {x}
</p>

))

}


</div>


);


}