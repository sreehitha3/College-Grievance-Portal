function GrievanceCard({ title, status }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px"
      }}
    >
      <h3>{title}</h3>
      <p>Status: {status}</p>
    </div>
  );
}

export default GrievanceCard;