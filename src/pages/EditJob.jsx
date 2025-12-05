import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  // Fetch job details
  useEffect(() => {
    const fetchJob = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        setJob(data);
      }
    };

    fetchJob();
  }, [jobId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:5000/api/jobs/${jobId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(job),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Job updated successfully!");
      navigate("/recruiter-dashboard");
    } else {
      setMessage(data.message || "Failed to update job");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[450px]">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Edit Job
        </h2>

        {message && (
          <p className="text-red-500 text-center mb-3 font-medium">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={job.title}
            onChange={(e) => setJob({ ...job, title: e.target.value })}
            placeholder="Job Title"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            value={job.company}
            onChange={(e) => setJob({ ...job, company: e.target.value })}
            placeholder="Company"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            value={job.location}
            onChange={(e) => setJob({ ...job, location: e.target.value })}
            placeholder="Location"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            value={job.salary}
            onChange={(e) => setJob({ ...job, salary: e.target.value })}
            placeholder="Salary"
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            value={job.description}
            onChange={(e) =>
              setJob({ ...job, description: e.target.value })
            }
            placeholder="Description"
            className="w-full border p-3 rounded-lg"
            rows="4"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
