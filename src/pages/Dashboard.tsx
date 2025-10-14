import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "@/components/BlogCard";

interface Blog {
  _id: string;
  title: string;
  topic: string;
  description: string;
  coverImage: string;
  publishDate: string;
  likes: number;
  author: string;
  content: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation()
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  // const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchMyBlogs = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL;
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get(`${baseURL}/blogs/my-blogs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
          console.log("Fetched blogs:", response.data);
          if(Array.isArray(response.data)) {

            setBlogs(response.data);
          } else {
            console.error("response is not an array", response.data)
            setBlogs([])
          }
      } catch (error) {
        console.error("Error fetching Blogs ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, [navigate, location]);

  const handleEdit = (id: string) => {
    navigate(`/edit-blog/${id}`);
  };
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    const baseURL = import.meta.env.VITE_BASE_URL;
    const token = localStorage.getItem("token");
    // setDeleteLoading(id);

    try {
      await axios.delete(`${baseURL}/blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBlogs(blogs.filter((blog) => blog._id !== id));
      alert("Blog deleted Successfully");
    } catch (error) {
      console.error("Error deleting blog", error);
      alert("Failed to delete blog");
    } finally {
      // setDeleteLoading(null);
    }
  };
 

  return (
    <div className="bg-purple-100 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-3xl text-purple-800 font-bold">
                {" "}
                Welcome to your Dashboard
              </h1>
              <p className="text-purple-600 mt-2">Manage your blogs</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate("/createblog")}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:b-purple-700"
              >
                Create New Blog
              </button>
              <button
                onClick={handleLogout}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
        {/* stats */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-purple-700 mb-4">
            Your Stats
          </h2>
          <div className="flex gap-8">
            <div>
              <p className="text-gray-600">Total Blogs</p>
              <p className="text-3xl font-bold text-purple-800">
                {" "}
                {Array.isArray(blogs) ? blogs.length : 0}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Total Likes</p>
              <p className="text-3xl font-bold text-purple-800">
                {Array.isArray(blogs)
                  ? blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)
                  : 0}
              </p>
            </div>
          </div>
        </div>

        {/* blogs section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-purple-700 mb-6">
            Your Blogs
          </h2>

          {loading ? (
            <p className="text-gray-500 text-center py-8">
              Loading your blogs...
            </p>
          ) : blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4 text-lg">
                You haven't created any blogs yet.
              </p>
              <button
                onClick={() => navigate("/createblog")}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
              >
                Create Your First Blog
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-6 justify-center">
              {blogs.map((blog) => (
                <BlogCard
                  key={blog._id}
                  id={blog._id}
                  title={blog.title}
                  topic={blog.topic}
                  author={blog.author}
                  date={blog.publishDate}
                  image={blog.coverImage}
                  content={blog.content}
                  description={blog.description}
                  showActions={true} // Show Edit/Delete buttons
                  onEdit={() => handleEdit(blog._id)}
                  onDelete={() => handleDelete(blog._id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
