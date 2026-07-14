const tasks=[

"Complete product testing",

"Review employee onboarding",

"Deploy new release",

"Client presentation"

];


export default function Deadlines(){


return(

<div className="deadlines">


<h2>
Upcoming Deadlines
</h2>


{
tasks.map(task=>(

<div
className="deadline"
key={task}
>

<div className="dot"/>

<p>
{task}
</p>


</div>

))

}


</div>

)

}