import ExecutiveHero from "../components/ExecutiveHero";

export default function DashboardHero({
    companies,
    leads
}){

return(

<div className="mb-8">

<ExecutiveHero

companies={companies}

leads={leads}

/>

</div>

);

}