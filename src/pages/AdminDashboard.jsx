import { grievances } from "../data/grievances";
function AdminDashboard() {
      <p>
  Total Complaints: {grievances.length}
</p>
  const pending =
    grievances.filter(
      (g) => g.status === "Pending"
    ).length;

  const resolved =
    grievances.filter(
      (g) => g.status === "Resolved"
    ).length;

  const underReview =
    grievances.filter(
      (g) => g.status === "Under Review"
    ).length;

  return (
    <>
      <h1>AdminDashboard Page</h1>
        <hr />

      <h2>Statistics</h2>

      <p>Total Complaints: {total}</p>

      <p>Pending: {pending}</p>

      <p>Resolved: {resolved}</p>

      <p>Under Review: {underReview}</p>

      <hr />

      <h2>All Grievances</h2>
    
      <table border="1">
  <thead>
    <tr>
      <th>Title</th>
      <th>Category</th>
      <th>Department</th>
      <th>Status</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
{
  grievances.map((g) => (
    <tr key={g.id}>
      <td>{g.title}</td>
      <td>{g.category}</td>
      <td>{g.department}</td>
      <td>{g.status}</td>
      <td>
  <button>View</button>
</td>
    </tr>
  ))
}
  </tbody>

</table>
    </>
  
  )
}

export default AdminDashboard;