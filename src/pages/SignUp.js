import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const SignUp = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const handleSignUp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post("http://localhost:3000/user/signup", {
                username,
                email,
                password,
            });
            localStorage.setItem("token", response.data.jwt);
            navigate("/");
        }
        catch {
            setError("Sign up failed. Please check your credentials.");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "bg-purple-100 h-screen flex justify-center items-center", children: _jsxs("div", { className: " ", children: [error && _jsx("p", { className: "text-red-500", children: error }), _jsxs("form", { className: "flex flex-col justify-center items-center bg-white p-12 space-y-4 shadow-xl rounded-lg", onSubmit: handleSignUp, children: [_jsx("h1", { className: "text-purple-500 text-3xl font-medium", children: "Welcome!!!" }), _jsx("p", { className: "text-purple-400", children: "Please, provide your information to sign up." }), _jsx("input", { type: "text", placeholder: "Username", required: true, value: username, onChange: (e) => setUsername(e.target.value), className: "border rounded-lg border-gray-400 w-full p-2" }), _jsx("input", { type: "text", placeholder: "Email", required: true, value: email, onChange: (e) => setEmail(e.target.value), className: "border rounded-lg border-gray-400 w-full p-2" }), _jsx("input", { type: "password", placeholder: "password", required: true, value: password, onChange: (e) => setPassword(e.target.value), className: "border rounded-lg border-gray-400 w-full p-2" }), _jsx("button", { className: "bg-purple-500 text-white p-2 rounded-xl w-[100px]", onClick: () => navigate("/"), disabled: loading, children: loading ? "Signing up ..." : "Sign Up" }), _jsxs("h6", { children: ["Already have an account? ", _jsx("span", { className: "text-purple-500 cursor-pointer", onClick: () => navigate("/login"), children: "Login here" })] })] })] }) }));
};
export default SignUp;
