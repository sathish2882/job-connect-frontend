import { useState } from "react";

export default function CreateJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage("");

    const response = await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        company,
        location,
        salary,
        description,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.message || "Failed to create job");
      return;
    }

    alert("Job created successfully!");
    window.location.href = "/recruiter-dashboard";
  };

  return (
    <div className="h-screen p-6 flex items-center justify-center bg-gray-100 ">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[450px]">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Create Job
        </h2>

      {message && <p className="text-red-500 mb-3">{message}</p>}

      <form onSubmit={handleCreate} className="space-y-4 w-96">
        <input
          type="text"
          placeholder="Job Title"
          className="w-full border p-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Company"
          className="w-full border p-3 rounded"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full border p-3 rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Salary"
          className="w-full border p-3 rounded"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-3 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-3 rounded-lg w-full"
        >
          Create Job
        </button>
      </form>
      </div>
    </div>
  );
}
