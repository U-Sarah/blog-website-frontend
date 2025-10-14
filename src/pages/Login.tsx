import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const baseURL = import.meta.env.VITE_BASE_URL
    console.log("Attempting login with:", { email });

    try {
     const response = await axios.post(`${baseURL}/user/login`, {email, password}) 
     const token = response.data.jwt
     localStorage.setItem("token", token)
    
     console.log("Login successful. Token saved:", response.data.token);
    //  redirecttohomepage
     navigate("/")
     window.location.reload()
    } catch(error:any) {
      console.error("Login error:", error.response?.data); 
      setError("Login failed. Please check your credentials.");
    } finally {
      setLoading(false)
    }
  }

  
  return (
    <div className="bg-purple-100 h-screen flex justify-center items-center">
      <div className=" ">
        {error && <p className="text-red-500">{error}</p>}
        <form
          className="flex flex-col justify-center items-center bg-white p-12 space-y-4 shadow-xl rounded-lg"
          onSubmit={handleLogin}
        >
          <h1 className="text-purple-500 text-3xl font-medium">
            Welcome Back!!!
          </h1>
          <p className="text-purple-400">
            Please, enter your credentials to login.
          </p>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border rounded-lg border-gray-400 w-full p-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border rounded-lg border-gray-400 w-full p-2"
          />
          <button
            className="bg-purple-500 text-white p-2 rounded-xl w-[100px]"
            // onClick={() => navigate("/")}
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in ..." : "Login"}
          </button>
          <div className="flex gap-3">
            <h5 className="text-sm">New to our platform? Sign up now.</h5>
            <button
              className="text-black text-sm"
              onClick={() => navigate("/signup")}
              type="button"
            >
              <span className="text-purple-700 cursor-pointer">Register</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
