import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CandidateDashboard() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs");
        const data = await res.json();

        if (res.ok) {
          setJobs(data); // ✅ your backend returns array ✔
        } else {
          setError("Failed to load jobs");
        }
      } catch {
        setError("Server error");
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">Available Jobs</h1>

      {error && <p className="text-red-500">{error}</p>}

      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job._id} className="p-4 bg-white rounded-xl shadow border">
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-700">{job.company}</p>
            <p className="text-gray-500">{job.location}</p>

            <button
              onClick={() => navigate(`/apply/${job._id}`)}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
