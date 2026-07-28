import { useState, useEffect } from "react";

import {
  Globe,
  Mail,
  Film,
  Server,
  Wrench,
  Bookmark
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
  motion,
  AnimatePresence
} from "framer-motion";


import { bookmarks } from "../data/bookmarks";

import Launcher from "./Launcher";
import Window from "./Window";
import Terminal from "./Terminal";
import Notification from "./Notification";





const apps = [

{
id:"social",
name:"Social",
icon:<Globe size={40}/>
},

{
id:"email",
name:"Email",
icon:<Mail size={40}/>
},

{
id:"anime",
name:"Anime",
icon:<Film size={40}/>
},

{
id:"movie",
name:"Movie",
icon:<Film size={40}/>
},

{
id:"selfhost",
name:"Self Host",
icon:<Server size={40}/>
},

{
id:"tools",
name:"Tools",
icon:<Wrench size={40}/>
}

];







export default function Desktop(){



const [open,setOpen]=useState(null);

const [launcher,setLauncher]=useState(false);

const [terminal,setTerminal]=useState(false);

const [notify,setNotify]=useState(
"System ready"
);



const [time,setTime]=useState(
new Date().toLocaleTimeString()
);






// CLOCK

useEffect(()=>{


const timer=setInterval(()=>{


setTime(
new Date().toLocaleTimeString()
);


},1000);



return()=>clearInterval(timer);


},[]);







// KEYBOARD SHORTCUTS


useEffect(()=>{


function shortcut(e){


if(
e.metaKey &&
e.code==="Space"
){

setLauncher(true);

setNotify(
"Launcher opened"
);

}




if(e.key==="Escape"){


setLauncher(false);

setTerminal(false);

setOpen(null);


}




if(e.key.toLowerCase()==="t"){


setTerminal(true);

setNotify(
"Terminal opened"
);


}










if(e.key.toLowerCase()==="g"){


window.open(
"https://github.com/Komi7",
"_blank"
);


}



}




window.addEventListener(
"keydown",
shortcut
);



return()=>{


window.removeEventListener(
"keydown",
shortcut
);


};


},[]);








return (



<div


className="
h-screen
overflow-hidden
relative
bg-cover
bg-center
text-[#cdd6f4]
font-mono
"

style={{

backgroundImage:
"url('/wallpapers/blue-lock.jpg')"

}}

>





{/* WALLPAPER EFFECT */}



<div

className="
absolute
inset-0
bg-black/60
backdrop-blur-[4px]
"

/>






<div

className="
relative
z-10
h-full
"

>








{/* TOP BAR */}



<div

className="
h-12
flex
items-center
justify-between
px-6
bg-black/50
border-b
border-[#45475a]
backdrop-blur-xl
"

>



<div

className="
text-blue-400
font-bold
"

>

 NixOS • Hyprland

</div>




<div>

{time}

</div>



</div>









{/* DESKTOP ICONS */}



<div

className="
flex
gap-6
p-10
flex-wrap
"

>





{

apps.map((app,index)=>(


<motion.button


key={app.id}


onClick={()=>setOpen(app.id)}


initial={{

opacity:0,
y:40

}}


animate={{

opacity:1,
y:0

}}


transition={{

delay:index*0.1

}}



whileHover={{

scale:1.1,
y:-10

}}



className="
w-32
h-32
rounded-2xl
bg-[#313244cc]
border
border-[#45475a]
backdrop-blur-xl
flex
flex-col
items-center
justify-center
gap-3
hover:border-blue-400
transition
"

>



<div

className="
text-blue-400
"

>

{app.icon}

</div>


{app.name}


</motion.button>


))


}









{/* BOOKMARK */}



<motion.a


href="https://bookmark.shousuke.ovh"

target="_blank"



whileHover={{

scale:1.1,
y:-10

}}



className="
w-32
h-32
rounded-2xl
bg-[#313244cc]
border
border-[#45475a]
backdrop-blur-xl
flex
flex-col
items-center
justify-center
gap-3
"

>


<Bookmark size={40}/>


Bookmark


</motion.a>








{/* GITHUB */}




<motion.a


href="https://github.com/Komi7"

target="_blank"



whileHover={{

scale:1.1,
y:-10

}}



className="
w-32
h-32
rounded-2xl
bg-[#313244cc]
border
border-[#45475a]
backdrop-blur-xl
flex
flex-col
items-center
justify-center
gap-3
"

>


<FaGithub size={40}/>


Github


</motion.a>







{/* DESKTOP FOLDERS */}



<div

className="
w-32
h-32
rounded-2xl
bg-[#313244cc]
border
border-[#45475a]
backdrop-blur-xl
flex
flex-col
items-center
justify-center
gap-2
"

>


<span className="text-4xl">

📁

</span>


Projects


</div>





<div

className="
w-32
h-32
rounded-2xl
bg-[#313244cc]
border
border-[#45475a]
backdrop-blur-xl
flex
flex-col
items-center
justify-center
gap-2
"

>


<span className="text-4xl">

📁

</span>


Media


</div>






</div>









{/* BOOKMARK WINDOW */}



<AnimatePresence>


{

open &&



<Window


title={`~/${open}`}


close={()=>setOpen(null)}

>


{

bookmarks[open]?.map(site=>(


<a

key={site.name}

href={site.url}

target="_blank"

rel="noreferrer"

className="
block
py-2
hover:text-blue-400
hover:translate-x-3
transition
"

>

&gt; {site.name}

</a>


))


}



</Window>


}


</AnimatePresence>










{/* TERMINAL WINDOW */}



{

terminal &&


<Window


title="terminal"


close={()=>setTerminal(false)}

>


<Terminal/>


</Window>


}









{/* LAUNCHER */}



{

launcher &&


<Launcher

close={()=>setLauncher(false)}

/>


}








{/* NOTIFICATION */}



{

notify &&


<Notification

text={notify}

/>


}



</div>


</div>


);


}