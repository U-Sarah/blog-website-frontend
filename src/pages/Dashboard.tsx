import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);
  return (<div>
    <div className="bg-purple-100 h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl text-purple-800 font-bold mb-4">Dashboard</h1>
      <p className="text-purple-500 mb-3">Welcome to your dashboard!</p>
      <h6 className="text-purple-500 mb-6">Here you can view your blog statistics, manage posts and more.</h6>
      <button
        onClick={handleLogout}
        className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700"
      >
        Logout
      </button>
    </div>
  </div>);
};

export default Dashboard;
