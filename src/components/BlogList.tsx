import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import BlogCard from "./BlogCard";
import axios from "axios";
import {motion} from "motion/react";


const BlogList = () => {
  const location = useLocation()
  const isHomePage = location.pathname === "/" || location.pathname === "/home";
  interface Blog {
    _id: string;
    title: string;
    topic: string;
    author: string;
    publishDate: string;
    coverImage: string;
    content: string;
    description: string;
  }


  const [blogs, setBlogs] = useState<Blog[] | null>(null);
  
  useEffect(() => {
    const fetchBlogs = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL
      try {
        const response = await axios.get(`${baseURL}/blogs`);
        const displayBlogs = isHomePage ? response.data.slice(0, 3) : response.data;
        setBlogs(displayBlogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    fetchBlogs();
  }, [isHomePage]);

  return (
    <motion.div
      className="flex flex-wrap gap-6 justify-center lg:mt-[-20px] "
     
    >
      {blogs &&
        blogs.map((blog: Blog) => (
          <BlogCard
            key={blog._id}
            title={blog.title}
            topic={blog.topic}
            author={blog.author}
            date={blog.publishDate}
            image={blog.coverImage}
            content={blog.content}
            description={blog.description}
          />
        ))}
    </motion.div>
  );
};

export default BlogList;

