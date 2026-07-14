interface Props{
name:string;
status:string;
progress:string;
}


export default function ProjectCard({
name,
status,
progress
}:Props){

return(

<div className="project-card">

<div className="project-top">

<h3>
{name}
</h3>

<span>
{status}
</span>

</div>


<div className="progress">

<div 
style={{
width:progress
}}
></div>

</div>


<p>
Progress {progress}
</p>


</div>

)

}