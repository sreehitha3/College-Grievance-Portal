import { grievances } from "../data/grievances";
import GrievanceCard from "../components/GrievanceCard";
import { Link } from "react-router-dom";

function Dashboard() {

    const totalComplaints = grievances.length;
    const pendingComplaints =
grievances.filter(
  (g) => g.status === "Pending"
).length;
const resolvedComplaints =
grievances.filter(
  (g) => g.status === "Resolved"
).length;
const underReview =
grievances.filter(
  (g) => g.status === "Under Review"
).length;

  return (
    <>
     <h1>Dashboard Page</h1>
     <p>Total Complaints: {totalComplaints}</p>
     <p>Pending: {pendingComplaints}</p>
     <p>Resolved: {resolvedComplaints}</p>
     <p>Under Review: {underReview}</p>
    <Link to="/creategrievances">
  <button>
    Create Grievance
  </button>
</Link>
  <h2>Recent Grievances</h2>

{
  grievances.map((g) => (
    <GrievanceCard
      key={g.id}
      title={g.title}
      status={g.status}
    />
  ))
}

    </>
   
  )
}

export default Dashboard;