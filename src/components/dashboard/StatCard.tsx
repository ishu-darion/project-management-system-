interface Props{
title:string;
value:string;
growth:string;
}


export default function StatCard({
title,
value,
growth
}:Props){

return(

<div className="stat-card">

<p>{title}</p>

<h2>
{value}
</h2>

<span>
{growth} this month
</span>


</div>

)

}