"use client";

import {
LayoutDashboard,
FolderKanban,
CheckSquare,
Users,
BarChart3,
FileText,
Settings
} from "lucide-react";


const menu=[

{
name:"Dashboard",
icon:LayoutDashboard
},

{
name:"Projects",
icon:FolderKanban
},

{
name:"Tasks",
icon:CheckSquare
},

{
name:"Team",
icon:Users
},

{
name:"Analytics",
icon:BarChart3
},

{
name:"Reports",
icon:FileText
},

{
name:"Settings",
icon:Settings
}

];


export default function Sidebar(){


return(

<aside className="sidebar">


<div className="logo">
DARION
</div>



<nav>

{
menu.map((item,index)=>{

const Icon=item.icon;


return(

<div 
className={
index===0
?
"menu active"
:
"menu"
}
key={item.name}
>

<Icon size={20}/>

<span>
{item.name}
</span>


</div>

)

})
}


</nav>



<div className="workspace">


<div className="avatar">
A
</div>


<div>

<h4>
Admin
</h4>

<p>
Workspace
</p>


</div>


</div>



</aside>

)

}