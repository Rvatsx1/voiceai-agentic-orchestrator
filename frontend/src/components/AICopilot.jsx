import { Bot } from "lucide-react";

export default function AICopilot({ leads }) {

  const best = [...leads].sort(
    (a,b)=>(b.lead_score||0)-(a.lead_score||0)
  )[0];

  return(

<div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-7">

<div className="flex justify-between items-center">

<div>

<p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">

AI COMMAND

</p>

<h2 className="text-2xl font-bold text-white mt-2">

Elliot 007

</h2>

</div>

<div className="h-12 w-12 rounded-xl bg-[#C59A6D]/10 flex items-center justify-center">

<Bot className="text-[#C59A6D]" />

</div>

</div>

<div className="mt-7 rounded-xl border border-[#2A2A2D] bg-[#1A1B1F] p-5">

<p className="text-zinc-400 leading-7">

Priority target detected.

</p>

<p className="mt-4 text-white font-semibold">

{best?.name||"--"}

</p>

<p className="text-[#C59A6D] mt-2">

Confidence {(best?.confidence)||95}%

</p>

</div>

</div>

);

}