import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post("http://localhost:3000/user/login", { email, password });
            const token = response.data.jwt;
            localStorage.setItem("token", token);
            console.log("Login successful. Token saved:", response.data.token);
            //  redirecttohomepage
            navigate("/");
        }
        catch {
            setError("Login failed. Please check your credentials.");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "bg-purple-100 h-screen flex justify-center items-center", children: _jsxs("div", { className: " ", children: [error && _jsx("p", { className: "text-red-500", children: error }), _jsxs("form", { className: "flex flex-col justify-center items-center bg-white p-12 space-y-4 shadow-xl rounded-lg", onSubmit: handleLogin, children: [_jsx("h1", { className: "text-purple-500 text-3xl font-medium", children: "Welcome Back!!!" }), _jsx("p", { className: "text-purple-400", children: "Please, enter your credentials to login." }), _jsx("input", { type: "text", placeholder: "Email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "border rounded-lg border-gray-400 w-full p-2" }), _jsx("input", { type: "password", placeholder: "Password", value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "border rounded-lg border-gray-400 w-full p-2" }), _jsx("button", { className: "bg-purple-500 text-white p-2 rounded-xl w-[100px]", onClick: () => navigate("/"), children: loading ? "Logging in ..." : "Login" }), _jsxs("div", { className: "flex gap-3", children: [_jsx("h5", { className: "text-sm", children: "New to our platform? Sign up now." }), _jsx("button", { className: "text-black text-sm", onClick: () => navigate("/signup"), children: _jsx("span", { className: "text-purple-700 cursor-pointer", children: "Register" }) })] })] })] }) }));
};
export default Login;
