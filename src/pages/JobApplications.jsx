import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function JobApplications() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [jobInfo, setJobInfo] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/applications/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();

      if (res.ok) {
        setApplications(data.applications || []);
        if (data.applications.length > 0) {
          setJobInfo(data.applications[0].job);
        }
      } else {
        setError(data.message || "Failed to load applications");
      }
    };

    fetchApplications();
  }, [jobId]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">
        Applications for: {jobInfo?.title || "Job"}
      </h1>

      {error && <p className="text-red-500 font-medium">{error}</p>}

      {applications.length === 0 ? (
        <p className="text-gray-600">No applications yet.</p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="p-4 bg-white shadow rounded-lg border">
              <h2 className="text-xl font-semibold">{app.canditate.name}</h2>
              <p className="text-gray-700">{app.canditate.email}</p>

              {app.resumeLink && (
                <a
                  href={app.resumeLink}
                  target="_blank"
                  className="text-blue-600 underline block mt-2"
                >
                  View Resume
                </a>
              )}

              <p className="mt-2 text-sm">Status:  
                <span className="font-medium"> {app.status}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
