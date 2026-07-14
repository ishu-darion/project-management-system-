"use client";


import {
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";


const data=[

{
month:"Jan",
value:4000
},

{
month:"Feb",
value:6500
},

{
month:"Mar",
value:9000
},

{
month:"Apr",
value:12000
},

{
month:"May",
value:15000
}

];



export default function AnalyticsChart(){


return(

<div className="chart-card">

<h2>
Growth Analytics
</h2>


<ResponsiveContainer
width="100%"
height={300}
>


<LineChart data={data}>


<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>


<Line

type="monotone"

dataKey="value"

strokeWidth={3}

/>


</LineChart>



</ResponsiveContainer>


</div>

)

}