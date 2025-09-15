import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx("div", { children: _jsxs("div", { className: "bg-purple-100 h-screen flex flex-col items-center justify-center", children: [_jsx("h1", { className: "text-3xl text-purple-800 font-bold mb-4", children: "Dashboard" }), _jsx("p", { className: "text-purple-500 mb-3", children: "Welcome to your dashboard!" }), _jsx("h6", { className: "text-purple-500 mb-6", children: "Here you can view your blog statistics, manage posts and more." }), _jsx("button", { onClick: handleLogout, className: "bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700", children: "Logout" })] }) }));
};
export default Dashboard;
