import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/blogs/${id}`);
        setBlog(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);
  if (loading) return <p>Loading...</p>;
  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="bg-purple-50 h-screen">
      <h1 className="text-3xl">{blog.title}</h1>
      <p>By {blog.author || "Unknown"}</p>
      <div>{blog.content}</div>
      <p>Likes: {blog.likes || 0}</p>
    </div>
  );
};

export default ReadMore;
