import { CiSearch } from "react-icons/ci";
import { useNavigate, useLocation } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation()
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if(searchQuery.trim()) {
      navigate(`/blogs?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <>
      <div className=" bg-purple-100 relative">
        <div className="absolute top-0 right-0 p-4 flex gap-2 max-lg:flex-col">
          {isLoggedIn ? (
            <button
              className="text-purple-500 text-2xl hover:text-purple-800 border border-gray-400 rounded-full p-2"
              onClick={() => navigate("/dashboard")}
              title="Dashboard"
              aria-label="LogOut"
            >
              <FaRegUser />
            </button>
          ) : (
            <>
              <motion.button
                onClick={() => navigate("/login")}
                className="bg-purple-400 text-white p-2 rounded-lg hover:bg-purple-500"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Login
              </motion.button>
              <motion.button
                onClick={() => navigate("/signup")}
                className="bg-purple-800 text-white p-2 rounded-lg hover:bg-purple-950"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign Up
              </motion.button>
            </>
          )}
        </div>
        {/* header content */}
        <div className="text-center p-14 ">
          <div>
            {isLoggedIn && (
              <button
                className="text-white bg-purple-600 p-1 rounded-lg"
                onClick={() => navigate("/createblog")}
              >
                Create Blog
              </button>
            )}
          </div>
          <button className="text-purple-400 p-1.5 text-sm max-lg:hidden hidden">
            Our blog
          </button>
          <button className="text-purple-400 p-1.5  max-lg:items-center max-lg:justify-center text-center max-lg:hidden text-sm">
            Pricing plans
          </button>
          <h1 className="text-4xl text text-purple-800 font-bold">
            Resources and Insights
          </h1>
          <p className="text-purple-500 p-4">
            The latest industry news, interviews, technologies, and resources.
          </p>
          <form onSubmit={handleSearch} className="bg-white flex w-fit m-auto items-center p-2 gap-2 rounded-lg border border-gray-300">
            <CiSearch />
            <input
              type="text"
              placeholder="Search blogs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 focus:outline-none "
            />
          </form>
        </div>
      </div>
    </>
  );
};

export default Header;
