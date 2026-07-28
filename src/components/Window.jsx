import {motion} from "framer-motion";


export default function Window({
title,
children,
close
}){


return (

<motion.div

drag

dragMomentum={false}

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
top-40
left-40
w-96
rounded-2xl
bg-[#1e1e2ecc]
border
border-[#45475a]
shadow-2xl
backdrop-blur-xl
overflow-hidden
resize
"

>


<div

className="
flex
justify-between
px-4
py-3
bg-black/30
text-pink-400
cursor-move
"

>


<span>

{title}

</span>


<button

onClick={close}

className="
text-red-400
"

>

●

</button>


</div>



<div className="
p-5
">

{children}

</div>



</motion.div>

)

}