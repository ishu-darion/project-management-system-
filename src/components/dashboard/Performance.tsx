const members=[

{
role:"Engineering",
score:"92%"
},

{
role:"Design",
score:"86%"
},

{
role:"Marketing",
score:"78%"
},

{
role:"Operations",
score:"90%"
}

];


export default function Performance(){


return(

<div className="performance">


<h2>
Team Performance
</h2>


{
members.map(member=>(

<div className="performance-item"
key={member.role}>


<div>

<span>
{member.role}
</span>

<strong>
{member.score}
</strong>


</div>


<div className="bar">

<div
style={{
width:member.score
}}
/>


</div>


</div>


))

}


</div>

)

}