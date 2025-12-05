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
          setJobs(data);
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
      {/* Top Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600">Available Jobs</h1>

        <button
          onClick={() => navigate("/my-applications")}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          My Applications
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job._id} className="p-4 bg-white rounded-xl shadow border">
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-700">{job.company}</p>
            <p className="text-gray-500">{job.location}</p>

            {/* Buttons */}
            <div className="mt-3 flex gap-3">
              <button
                onClick={() => navigate(`/job/${job._id}`)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                View Details
              </button>

              <button
                onClick={() => navigate(`/apply/${job._id}`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
