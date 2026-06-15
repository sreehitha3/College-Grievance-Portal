import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <h1>College Grievance Portal</h1>

      <p>
        Welcome to the College Grievance Portal.
      </p>

      <p>
        Students can submit complaints regarding:
      </p>

      <ul>
        <li>Academics</li>
        <li>Hostel</li>
        <li>Library</li>
        <li>Transport</li>
        <li>Infrastructure</li>
      </ul>

      <Link to="/login">
        <button>Login</button>
      </Link>

      {" "}

      <Link to="/register">
        <button>Register</button>
      </Link>
    </>
  );
}

export default Home;