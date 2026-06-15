import GrievanceCard from "../components/GrievanceCard";
import { grievances } from "../data/grievances";
function MyGrievances() {
{
  grievances.map((g) => {
    return (
      <GrievanceCard
        key={g.id}
        title={g.title}
        status={g.status}
      />
    );
  })
}
  
}

export default MyGrievances;