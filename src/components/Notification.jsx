import {motion} from "framer-motion";


export default function Notification({text}){


return (

<motion.div

initial={{
opacity:0,
x:100
}}

animate={{
opacity:1,
x:0
}}

className="
absolute
right-8
top-20
bg-[#1e1e2e]
border
border-[#45475a]
rounded-xl
p-4
text-green-400
shadow-xl
"

>


✓ {text}


</motion.div>


)

}