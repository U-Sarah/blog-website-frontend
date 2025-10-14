import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const SignUp = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const baseURL = import.meta.env.VITE_BASE_URL

    try {
      const response = await axios.post(`${baseURL}/user/signup`, {
        username,
        email,
        password,
      });
      localStorage.setItem("token", response.data.jwt);
      navigate("/");
      window.location.reload()
    } catch(error: any) {
      console.error("Signup error:", error.response?.data);
      setError("Sign up failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-purple-100 h-screen flex justify-center items-center">
      <div className=" ">
        {error && <p className="text-red-500">{error}</p>}
        <form
          className="flex flex-col justify-center items-center bg-white p-12 space-y-4 shadow-xl rounded-lg"
          onSubmit={handleSignUp}
        >
          <h1 className="text-purple-500 text-3xl font-medium">Welcome!!!</h1>
          <p className="text-purple-400">
            Please, provide your information to sign up.
          </p>
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border rounded-lg border-gray-400 w-full p-2"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded-lg border-gray-400 w-full p-2"
          />
          <input
            type="password"
            placeholder="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border rounded-lg border-gray-400 w-full p-2"
          />

          <button
            className="bg-purple-500 text-white p-2 rounded-xl w-[100px]"
            // onClick={() => navigate("/")}
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing up ..." : "Sign Up"}
          </button>
          <h6>Already have an account? <span className="text-purple-500 cursor-pointer" onClick={() => navigate("/login")}>Login here</span></h6>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
