import {useState} from "react";

import Boot from "./components/Boot";
import Login from "./components/Login";
import Desktop from "./components/Desktop";


export default function App(){


const [stage,setStage]=useState("boot");



return (

<>


{
stage==="boot" &&

<Boot

finish={()=>setStage("login")}

/>

}



{
stage==="login" &&

<Login

login={()=>setStage("desktop")}

/>

}



{
stage==="desktop" &&

<Desktop/>

}



</>


);


}