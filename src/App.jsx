import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import JobDetails from "./pages/JobDetails";
import ApplyForm from "./pages/ApplyForm";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Job Portal</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/apply/:id" element={<ApplyForm />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;