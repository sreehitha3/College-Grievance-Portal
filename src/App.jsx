import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyGrievances from "./pages/MyGrievances";
import Dashboard from "./pages/Dashboard";
import CreateGrievances from "./pages/CreateGrievances";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
    <Navbar/>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/MyGrievances" element={<MyGrievances />} />
        <Route path="/CreateGrievances" element={<CreateGrievances />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />

      </Routes>

    </BrowserRouter>
  )
}


export default App