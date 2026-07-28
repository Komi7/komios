import { useState, useRef, useEffect } from "react";


const commands = {


help: `
Available commands:

help        Show commands
clear       Clear terminal
fastfetch   System information
neofetch    System information
hardware    Show machine specs
ls          List files
services    Show services
bookmark    Open bookmark
github      Open Github
jellyfin    Open Jellyfin
nextcloud   Open Nextcloud
qbit        Open qBittorrent
date        Show date
whoami      Show user

`,





fastfetch: String.raw`

        .--.
       |o_o |
       |:_/ |
      //   \ \
     (|     | )
    /'\_   _/\
    \___)=(___/


OS:        KomiOS Quantum Edition
Kernel:    Linux Zen 6.x
WM:        Hyprland
Shell:     Fish
Terminal:  KomiTerm

CPU:       HyperCore Ultra 999
GPU:       RTX 9090 Cyber Edition
RAM:       2TB DDR7
Storage:   100TB NVMe Gen8

Machine:   KomiOS Titan X

Services:
✓ Jellyfin Online
✓ Nextcloud Online
✓ Bookmark Online

`,






neofetch: String.raw`

OS:        KomiOS Quantum Edition
Host:      KomiOS Titan X
Kernel:    Linux Zen
CPU:       HyperCore Ultra 999
GPU:       RTX 9090 Cyber Edition
Memory:    2TB DDR7
Disk:      100TB NVMe Gen8
WM:        Hyprland
Shell:     Fish

`,





hardware:`

========================

       KOMIOS TITAN X

========================


CPU:
HyperCore Ultra 999


GPU:
RTX 9090 Cyber Edition


RAM:
2TB DDR7 Quantum RAM


Storage:
100TB NVMe Gen8


Network:
10Gbps Fiber


Cooling:
Liquid Plasma Cooling


========================

`,





ls:`

Desktop
Documents
Downloads
Projects
Media
Bookmarks
SelfHost
Applications
System

`,





services:`

✓ Jellyfin
✓ Nextcloud
✓ qBittorrent
✓ TrueNAS
✓ File Manager
✓ Bookmark
✓ OmniTools

All services online.

`,




whoami:

"shousuke",


};









export default function Terminal(){



const [input,setInput]=useState("");



const [lines,setLines]=useState([

"KomiTerm v2.0",
"Welcome shousuke",
"Type 'help' for commands"

]);



const [history,setHistory]=useState([]);

const [historyIndex,setHistoryIndex]=useState(-1);



const inputRef=useRef();






useEffect(()=>{


inputRef.current?.focus();


},[]);








function open(url){


window.open(
url,
"_blank"
);


}









function execute(e){



if(e.key !== "Enter")
return;




const command=input
.trim()
.toLowerCase();



setHistory([

...history,

command

]);



setHistoryIndex(-1);



let output="";





switch(command){



case "":


output="";


break;





case "clear":


setLines([]);

setInput("");

return;







case "bookmark":


open(
"https://bookmark.shousuke.ovh"
);


output="Opening bookmark...";


break;






case "github":


open(
"https://github.com/Komi7"
);


output="Opening Github...";


break;







case "jellyfin":


open(
"https://jellyfin.shousuke.ovh"
);


output="Opening Jellyfin...";


break;







case "nextcloud":


open(
"https://nextcloud.shousuke.ovh"
);


output="Opening Nextcloud...";


break;








case "qbit":


open(
"https://qbit.shousuke.ovh"
);


output="Opening qBittorrent...";


break;







case "date":


output=
new Date().toString();


break;







default:


output =
commands[command]
||
`command not found: ${command}`;


}







setLines(prev=>[

...prev,

`shousuke@komios:$ ${command}`,

output

]);



setInput("");



}









function historyMove(e){



if(e.key==="ArrowUp"){



let index=Math.min(

historyIndex+1,

history.length-1

);



setHistoryIndex(index);



setInput(

history[
history.length-1-index
] || ""

);



}





if(e.key==="ArrowDown"){



let index=Math.max(

historyIndex-1,

-1

);



setHistoryIndex(index);



setInput(

index===-1

?

""

:

history[
history.length-1-index
]

);



}



}









return (



<div

className="
text-green-400
font-mono
text-sm
"

onClick={()=>inputRef.current.focus()}

>





<div

className="
h-80
overflow-y-auto
mb-3
"

>



{

lines.map((line,index)=>(


<pre key={index}>

{line}

</pre>


))


}



</div>








<div>


shousuke@komios:$


<input


ref={inputRef}


value={input}


onChange={e=>setInput(e.target.value)}



onKeyDown={(e)=>{


execute(e);

historyMove(e);


}}



className="
bg-transparent
outline-none
text-green-400
ml-2
w-64
"


/>



</div>





</div>


);


}