import { Crown } from "lucide-react";

export default function TopLeadCard({leads}){

const lead=[...leads].sort(
(a,b)=>(b.lead_score||0)-(a.lead_score||0)
)[0];

if(!lead) return null;

return(

<div className="card shadow-soft p-7">

<div className="flex justify-between">

<div>

<p className="gold uppercase tracking-[4px] text-[11px]">

TOP OPPORTUNITY

</p>

<h2 className="text-white text-2xl font-bold mt-2">

Priority Lead

</h2>

</div>

<Crown className="text-[#C59A6D]"/>

</div>

<h3 className="text-white text-3xl font-bold mt-7">

{lead.name}

</h3>

<p className="text-zinc-400 mt-2">

Score {lead.lead_score}

</p>

<div className="mt-6 border-t border-zinc-800 pt-5">

<p className="text-zinc-500">

Budget

</p>

<p className="text-white mt-2">

{lead.budget||"--"}

</p>

</div>

</div>

);

}