import {useState} from "react";



export default function Login({login}){


const [password,setPassword]=useState("");





function submit(e){


e.preventDefault();


login();


}





return (

<div


className="
h-screen
flex
items-center
justify-center
bg-cover
bg-center
relative
"

style={{

backgroundImage:
"url('/wallpapers/blue-lock.jpg')"

}}


>


<div

className="
absolute
inset-0
bg-black/70
backdrop-blur-md
"

/>




<form


onSubmit={submit}


className="
relative
z-10
w-96
bg-[#1e1e2ecc]
border
border-[#45475a]
rounded-3xl
p-8
text-center
backdrop-blur-xl
shadow-2xl
"

>



<img


src="/images/shousuke.png"


className="
w-40
h-40
rounded-full
mx-auto
border-4
border-blue-400
shadow-lg
"

alt="Shousuke"



/>





<h1

className="
text-3xl
text-blue-400
font-bold
mt-5
"

>

shousuke@komi

</h1>





<p className="
text-green-400
mt-5
"

>

KomiOS Session

</p>






<input


type="password"


value={password}


onChange={
e=>setPassword(e.target.value)
}



placeholder="Password"


className="
mt-6
w-full
bg-black/40
border
border-gray-600
rounded-xl
p-3
text-white
outline-none
"

 />






<button


className="
mt-6
w-full
bg-blue-400
text-black
font-bold
rounded-xl
p-3
hover:scale-105
transition
"

>


ENTER SESSION


</button>






</form>



</div>


);


}