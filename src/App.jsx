import { BrowserRouter, Routes, Route } from "react-router-dom";
import Jobs from "./pages/Jobs";
import Login from "./pages/login";
import Signup from "./pages/Signup";
import JobDetails from "./pages/JobDetails";
import Apply from "./pages/Apply";
import Dashboard from "./pages/Dashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CreateJob from "./pages/CreateJob";
import EditJob from "./pages/EditJob";
import JobApplications from "./pages/JobApplications";
import CandidateDashboard from "./pages/CandidateDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job/:id" element={<JobDetails />} /> 
        <Route path="/apply/:id" element={<Apply />} /> 
        <Route path="/dashboard" element={<Dashboard />} /> 
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} /> 
        <Route path="/create-job" element={<CreateJob />} /> 
        <Route path="/edit-job/:jobId" element={<EditJob />} />
        <Route path="/applications/:jobId" element={<JobApplications />} />
        <Route path="/candidate-dashboard" element={<CandidateDashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
