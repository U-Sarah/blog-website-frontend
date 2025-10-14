import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ReadMore = () => {
  interface Blog {
    _id: string;
    title: string;
    topic: string;
    author: string;
    publishDate: string;
    coverImage: string;
    content: string;
    description: string;
    likes: number;
    likedBy: string[];
  }
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [likeLoading, setLikeLoading] = useState(false);
  const [hasLiked, setHasLiked] = useState(false);
  // const [userId, setUserId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchBlog = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL;
      const token = localStorage.getItem("token");

      try {
        //GEt BLOG
        const blogRes = await axios.get(`${baseURL}/blogs/${id}`);
        setBlog(blogRes.data);

        //get current user to check if they liked
        const userRes = await axios.get(`${baseURL}/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const currentUserId = userRes.data._id;
        // setUserId(currentUserId);
        setHasLiked(blogRes.data.likedBy.includes(currentUserId));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, navigate]);

  const handleLike = async () => {
    const baseURL = import.meta.env.VITE_BASE_URL;
    const token = localStorage.getItem("token");
    setLikeLoading(true);

    try {
      const endPoint = hasLiked ? "unlike" : "like";
      const response = await axios.put(
        `${baseURL}/blogs/${id}/${endPoint}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      //update local state
      setBlog((prev) =>
        prev ? { ...prev, likes: response.data.likes } : prev
      );
      setHasLiked(!hasLiked);
    } catch (error: any) {
      console.error("Error toggling like:", error);
    } finally {
      setLikeLoading(false);
    }
  };
  if (loading) return <p>Loading...</p>;
  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="bg-purple-50 min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        {/* Cover Image */}
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-64 object-cover rounded-lg mb-6"
        />

        {/* Topic Badge */}
        <span className="inline-block bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold mb-4">
          {blog.topic}
        </span>

        {/* Title */}
        <h1 className="text-4xl font-bold text-purple-900 mb-4">
          {blog.title}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-gray-600 mb-6 pb-6 border-b">
          <p>
            By <span className="font-semibold">{blog.author || "Unknown"}</span>
          </p>
          <p>•</p>
          <p>{blog.publishDate}</p>
        </div>

        {/* Description */}
        <p className="text-lg text-gray-700 mb-6 italic">{blog.description}</p>

        {/* Content */}
        <div className="prose prose-lg max-w-[800px] mb-8">
          <p className="text-gray-800 whitespace-pre-wrap">{blog.content}</p>
        </div>

        {/* Like Section */}
        <div className="border-t pt-6 flex items-center gap-4">
          <button
            onClick={handleLike}
            disabled={likeLoading}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
              hasLiked
                ? "bg-purple-600 text-white hover:bg-purple-700"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            } disabled:opacity-50`}
          >
            <span className="text-xl">{hasLiked ? "❤️" : "🤍"}</span>
            {likeLoading ? "Loading..." : hasLiked ? "Liked" : "Like"}
          </button>
          <span className="text-gray-600 text-lg">
            {blog.likes || 0} {blog.likes === 1 ? "like" : "likes"}
          </span>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/blogs")}
          className="mt-6 text-purple-600 hover:text-purple-800 font-semibold"
        >
          ← Back to all blogs
        </button>
      </div>
      {/* <h1 className="text-3xl">{blog.title}</h1>
      <p>By {blog.author || "Unknown"}</p>
      <div>{blog.content}</div>
      <p>Likes: {blog.likes || 0}</p> */}
    </div>
  );
};

export default ReadMore;
