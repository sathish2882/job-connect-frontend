import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ApplicationsList() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`http://localhost:5000/api/applications/${jobId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
          setApplications(data);
        } else {
          setError("Failed to load applications");
        }
      } catch {
        setError("Server Error");
      }
    };

    fetchApps();
  }, [jobId]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Applications</h1>

      {error && <p className="text-red-500">{error}</p>}

      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="p-4 bg-white border rounded-lg shadow">
              <h2 className="text-xl font-semibold">{app.candidate.name}</h2>
              <p>{app.candidate.email}</p>

              <p className="mt-2">
                <span className="font-semibold">Status:</span> {app.status}
              </p>

              <a
                href={app.resumeLink}
                target="_blank"
                className="text-blue-600 underline mt-2 inline-block"
              >
                View Resume
              </a>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => navigate("/recruiter-dashboard")}
        className="mt-6 px-4 py-2 bg-gray-500 text-white rounded-lg"
      >
        Back
      </button>
    </div>
  );
}
