import { useState, useEffect } from "react";

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/applications/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        console.log(data)

        if (res.ok) {
          setApps(data.apps || data.applications || data);
        } else {
          setError("Failed to load applications");
        }
      } catch {
        setError("Server error");
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        My Applications
      </h1>

      {error && (
        <p className="text-red-500 font-medium mb-4">{error}</p>
      )}

      {/* If no applications */}
      {apps.length === 0 && (
        <p className="text-gray-600">You have not applied to any jobs yet.</p>
      )}

      {/* Applications list */}
      <div className="space-y-4">
        {apps.map((app) => (
          <div
            key={app._id}
            className="bg-white p-5 rounded-xl shadow border"
          >
            <h2 className="text-xl font-semibold">
              {app.job?.title || "Job Title Missing"}
            </h2>

            <p className="text-gray-700">
              {app.job?.company || "Company not available"}
            </p>

            <p className="text-gray-500">
              Status:{" "}
              <span className="font-semibold capitalize">
                {app.status}
              </span>
            </p>

            {app.resumeLink && (
              <a
                href={app.resumeLink}
                target="_blank"
                className="text-blue-600 underline block mt-2"
              >
                View Resume
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
