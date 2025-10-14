import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import BlogCard from "./BlogCard";
import BlogCardSkeleton from "./BlogCardSkeleton";
import axios from "axios";
import { motion } from "motion/react";

const BlogList = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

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
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(isHomePage ? 3 : 6);
  const [availableTopics, setAvailableTopics] = useState<string[]>([]);

  const skeletonCount = isHomePage ? 3 : 11;

  useEffect(() => {
    const fetchBlogs = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL;
      setLoading(true);

      try {
        const response = await axios.get(`${baseURL}/blogs`);
        let filteredBlogs = response.data;

        // Filter by topic
        if (selectedTopic !== "All") {
          filteredBlogs = filteredBlogs.filter(
            (blog: Blog) => blog.topic === selectedTopic
          );
        }

        // Filter by search query
        if (searchQuery) {
          filteredBlogs = filteredBlogs.filter(
            (blog: Blog) =>
              blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              blog.description
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
              blog.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
              blog.topic.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        const displayBlogs = isHomePage
          ? filteredBlogs.slice(0, 3)
          : filteredBlogs;

        setBlogs(displayBlogs);

        // Extract unique topics
        const topics = [
          ...new Set(response.data.map((blog: Blog) => blog.topic)),
        ];
        setAvailableTopics(topics as string[]);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [isHomePage, selectedTopic, searchQuery]);

  return (
    <div>
      {/* Search Result Info */}
      {!isHomePage && searchQuery && (
        <div className="text-center mb-6">
          <p className="text-purple-700 text-lg">
            Search results for:{" "}
            <span className="font-bold">"{searchQuery}"</span>
          </p>
          {blogs && blogs.length === 0 && (
            <p className="text-gray-600 mt-2">
              No blogs found matching your search.
            </p>
          )}
        </div>
      )}

      {/* Category Filter - Only show on blogs page, not homepage */}
      {!isHomePage && !searchQuery && (
        <div className="mb-6 flex justify-center">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <label className="text-purple-700 font-semibold mr-3">
              Filter by Category:
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="border border-purple-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="All">All Topics</option>
              {availableTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Blogs Grid */}
      <motion.div className="flex flex-wrap gap-6 justify-center lg:mt-[-20px]">
        {loading &&
          Array.from({ length: skeletonCount }).map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}

        {!loading &&
          blogs &&
          blogs
            .slice(0, visibleCount)
            .map((blog: Blog) => (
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
              />
            ))}

        {!loading && blogs && blogs.length === 0 && !searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No blogs found for this category.
            </p>
          </div>
        )}
        {/* Load More Button */}
        {!loading && blogs && visibleCount < blogs.length && (
          <div className="w-full flex justify-center mt-4 mb-4">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-6 py-2  text-black border border-purple-600 cursor-pointer hover:bg-purple-700 transition"
            >
              Load More
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default BlogList;
