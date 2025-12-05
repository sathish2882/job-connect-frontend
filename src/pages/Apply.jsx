import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Apply() {
  const { id: jobId } = useParams(); // route param: /apply/:id
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [resumeLink, setResumeLink] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  console.log(job);

  const token = localStorage.getItem("token");

  useEffect(() => {
    // fetch job details to show on page (optional)
    const fetchJob = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/jobs/${jobId}`);
        const data = await res.json();
        console.log("Job data:", data);
        if (res.ok) {
          setJob(data);}
      } catch (err) {
        // silently ignore — job preview is optional
      }
    };
    fetchJob();
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!resumeLink.trim()) {
      setMessage("Please add a resume link (Google Drive / Dropbox or public URL).");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/api/applications/apply/${jobId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resumeLink }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Apply failed");
        setLoading(false);
        return;
      }

      // success
      setMessage("Applied successfully!");
      setTimeout(() => {
        // redirect to candidate dashboard or applied jobs page
        navigate("/candidate-dashboard");
      }, 900);
    } catch (err) {
      setMessage("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-lg">
        <h2 className="text-2xl font-bold text-blue-600 mb-4">Apply for Job</h2>

        {job ? (
          <div className="mb-4 border p-3 rounded bg-gray-50">
            <h3 className="text-lg font-semibold">{job.job.title}</h3>
            <p className="text-sm text-gray-600">{job.job.company} — {job.job.location}</p>
            {job.salary && <p className="text-sm text-gray-500">Salary: {job.job.salary}</p>}
          </div>
        ) : (
          <p className="text-sm text-gray-500 mb-4">Loading job details…</p>
        )}

        {message && (
          <div className="mb-3 text-center">
            <p className={`px-3 py-2 rounded ${message.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
              {message}
            </p>
          </div>
        )}

        <form onSubmit={handleApply} className="space-y-4">
          <label className="block text-sm font-medium">Resume Link (public URL)</label>
          <input
            type="url"
            placeholder="https://drive.google.com/..."
            value={resumeLink}
            onChange={(e) => setResumeLink(e.target.value)}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Applying..." : "Apply Now"}
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 border rounded-lg"
            >
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
