import {
Database,
Wifi,
Cpu,
CheckCircle2
} from "lucide-react";

const items=[
["Voice Engine",Wifi],
["MongoDB",Database],
["Elliot 007",Cpu],
["Campaign API",CheckCircle2],
];

export default function SystemHealth(){

return(

<div className="card shadow-soft p-7">

<p className="gold uppercase tracking-[4px] text-[11px]">

SYSTEM

</p>

<h2 className="text-white text-2xl font-bold mt-2">

Health

</h2>

<div className="space-y-5 mt-7">

{items.map(([name,Icon])=>

<div
key={name}
className="flex justify-between items-center border-b border-zinc-800 pb-4">

<div className="flex gap-3 items-center">

<Icon
size={16}
className="text-[#C59A6D]"
 />

<span className="text-white">

{name}

</span>

</div>

<span className="text-emerald-400">

ONLINE

</span>

</div>

)}

</div>

</div>

);

}