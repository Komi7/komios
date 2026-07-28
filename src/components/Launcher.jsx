import {useState} from "react";
import {motion} from "framer-motion";


const apps=[

{
name:"Bookmark",
url:"https://bookmark.shousuke.ovh"
},

{
name:"Github",
url:"https://github.com/Komi7"
},

{
name:"Jellyfin",
url:"https://jellyfin.shousuke.ovh"
},

{
name:"Nextcloud",
url:"https://nextcloud.shousuke.ovh"
},

{
name:"qBittorrent",
url:"https://qbit.shousuke.ovh"
}

];



export default function Launcher({close}){


const [search,setSearch]=useState("");



const filtered=apps.filter(app=>

app.name
.toLowerCase()
.includes(
search.toLowerCase()
)

);



return (

<motion.div

initial={{
opacity:0,
scale:.8
}}

animate={{
opacity:1,
scale:1
}}

className="
absolute
top-24
left-1/2
-translate-x-1/2
w-96
bg-[#1e1e2eee]
border
border-[#45475a]
rounded-2xl
p-5
backdrop-blur-xl
shadow-2xl
z-50
"

>


<input


autoFocus


value={search}


onChange={
e=>setSearch(e.target.value)
}



placeholder="Search application..."



className="
w-full
bg-black/40
p-3
rounded-xl
outline-none
text-white
"

 />





<div className="mt-4">


{

filtered.map(app=>(


<button

key={app.name}


onClick={()=>{

window.open(
app.url,
"_blank"
);

close();

}}



className="
block
w-full
text-left
p-3
hover:bg-blue-400/20
rounded-xl
"

>

&gt; {app.name}

</button>


))


}


</div>



</motion.div>


);


}