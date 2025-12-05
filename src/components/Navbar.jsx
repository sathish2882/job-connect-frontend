import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        {/* single row with fixed height so everything lines up */}
        <div className="h-16 flex items-center justify-between">

          {/* LEFT: logo + small nav */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate("/")}
              className="text-2xl font-bold text-blue-600 leading-none"
            >
              JobConnect
            </button>

            {/* small nav links (hidden on very small screens) */}
            <div className="hidden sm:flex items-center gap-4">
              {token && role === "candidate" && (
                <button
                  onClick={() => navigate("/candidate-dashboard")}
                  className="text-sm text-gray-700 hover:text-blue-600 font-medium"
                >
                  Jobs
                </button>
              )}

              {token && role === "recruiter" && (
                <button
                  onClick={() => navigate("/recruiter-dashboard")}
                  className="text-sm text-gray-700 hover:text-blue-600 font-medium"
                >
                  Dashboard
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: auth / role / logout */}
          <div className="flex items-center gap-4">
            {!token ? (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="text-sm text-gray-700 hover:text-blue-600 font-medium"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/signup")}
                  className="px-3 py-1 border border-blue-500 text-blue-600 font-medium rounded-md hover:bg-blue-50"
                >
                  Signup
                </button>
              </>
            ) : (
              <>
                <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-md">
                  Role: <b className="ml-1 lowercase">{role}</b>
                </span>

                <button
                  onClick={handleLogout}
                  className="px-3 py-1 bg-red-600 text-white rounded-md font-medium hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
