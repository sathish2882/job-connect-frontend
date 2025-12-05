import { useEffect, useState } from "react";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const response = await fetch("http://localhost:5000/api/jobs", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    setJobs(data);
 

    console.log("DATA FROM BACKEND:", data)
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Recruiter Dashboard</h1>

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          onClick={() => (window.location.href = "/create-job")}
        >
          + Create Job
        </button>
      </div>

      {jobs.length === 0 ? (
        <p>No jobs posted yet.</p>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job._id} className="border p-4 rounded-lg shadow">
              <h2 className="text-xl font-semibold">{job.title}</h2>
              <p className="text-gray-600">{job.company}</p>
              <p className="text-gray-500">{job.location}</p>

              <div className="flex gap-3 mt-3">
                <button
                  className="bg-green-600 text-white px-3 py-1 rounded"
                  onClick={() =>
                    (window.location.href = `/edit-job/${job._id}`)
                  }
                >
                  Edit
                </button>

                <button
                  className="bg-gray-800 text-white px-3 py-1 rounded"
                  onClick={() =>
                    (window.location.href = `/applications/${job._id}`)
                  }
                >
                  Applications
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
