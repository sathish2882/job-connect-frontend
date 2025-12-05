import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  console.log("Job details", job)

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/jobs/${id}`);
        const data = await res.json();
        console.log(data);

        if (res.ok) {
          setJob(data);
        } else {
          setError("Failed to load job details");
        }
      } catch {
        setError("Server error");
      }
    };

    fetchJob();
  }, [id]);

  if (error) return <p className="text-red-500 p-4">{error}</p>;
  if (!job) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6 flex flex-col">
      <div className="flex justify-end">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-blue-300 rounded-lg hover:bg-gray-400 w-24"
      >
        Back
      </button>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl">

      <h1 className="text-3xl font-bold text-blue-600 mb-4">{job.job.title}</h1>

      <p className="text-lg text-gray-700"><b>Company:</b> {job.job.company}</p>
      <p className="text-lg text-gray-700"><b>Location:</b> {job.job.location}</p>
      <p className="text-lg text-gray-700"><b>Salary:</b> {job.job.salary}</p>

      <button
        onClick={() => navigate(`/apply/${job.job._id}`)}
        className="mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-32"
      >
        Apply Now
      </button>
      </div>
    </div>
  );
}
