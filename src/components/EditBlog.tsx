import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditBlog = () => {
  //   const formFields = [
  //     {
  //       name: "title",
  //       label: "Title",
  //       type: "text",
  //       placeholder: "Title",
  //     },
  //     {
  //       name: "topic",
  //       label: "Topic",
  //       type: "text",
  //       placeholder: "Topic",
  //     },
  //     {
  //       name: "description",
  //       label: "Description",
  //       type: "textarea",
  //       placeholder: "Description",
  //     },
  //     {
  //       name: "content",
  //       label: "Blog Content",
  //       type: "textarea",
  //       placeholder: "Blog Content",
  //       rows: 6,
  //     },
  //     {
  //       name: "author",
  //       label: "Author",
  //       type: "text",
  //       placeholder: "Author",
  //     },
  //     {
  //       name: "publishDate",
  //       label: "Publish Date",
  //       type: "date",
  //       placeholder: "Publish Date",
  //     },
  //     {
  //       name: "coverImage",
  //       label: "Cover Image URL",
  //       type: "text",
  //       placeholder: "Cover Image URL",
  //     },
  //   ];
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [fetchLoading, setFetchLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [topics, setTopics] = useState<string[]>([]);
  const [topicsLoading, setTopicsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchBlog = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL;

      try {
        const response = await axios.get(`${baseURL}/blogs/${id}`);
        const blog = response.data;

        setTitle(blog.title);
        setTopic(blog.topic);
        setDescription(blog.description);
        setContent(blog.content);
        setAuthor(blog.author);
        setPublishDate(blog.publishDate);
        setCoverImage(blog.coverImage);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setFetchLoading(false);
      }
    };
    fetchBlog();
  }, [id, navigate]);

  useEffect(() => {
    const fetchTopics = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL;
      try {
        const response = await axios.get(`${baseURL}/blogs/topics`);
        setTopics(response.data);
      } catch (error) {
        console.error("Error fetching topics", error);
        setTopics(["Technology", "Design", "Web Development", "Other"]);
      } finally {
        setTopicsLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to edit a blog");
      setLoading(false);
      return;
    }

    const baseURL = import.meta.env.VITE_BASE_URL;

    const blogData = {
      title,
      topic,
      description,
      content,
      author,
      publishDate,
      coverImage,
    };
    try {
      await axios.put(`${baseURL}/blogs/${id}`, blogData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSuccess("Blog updated successfully");
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Something went wrong");
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="bg-purple-50 h-screen flex items-center justify-center">
        <p className="text-purple-600 text-xl">Loading Blog...</p>
      </div>
    );
  }

  return (
    <div className="bg-purple-50 justify-center flex items-center min-h-screen py-8">
      <form
        className="items-center justify-center flex flex-col bg-white p-9 space-y-4 shadow-xl w-full rounded-lg max-w-2xl m-auto"
        onSubmit={handleSubmit}
      >
        <h1>EDIT BLOG</h1>
        {error && <p className="text-red-500 text-center">{error}</p>}
        {success && <p className="text-green-500 text-center">{success}</p>}

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          required
        />
        {/* topic dropdown */}
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
        >
          <option value="">
            {topicsLoading ? "Loading topic" : "Select a topic"}
          </option>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {/* <input
          type="text"
          placeholder="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          required
        /> */}
        <textarea
          placeholder="Description"
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          required
        ></textarea>
        <textarea
          placeholder="Blog Content"
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none h-48"
          onChange={(e) => setContent(e.target.value)}
          value={content}
          required
        ></textarea>
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          required
        />
        <input
          type="date"
          placeholder="Publish Date"
          onChange={(e) => setPublishDate(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          value={publishDate}
          required
        />
        <input
          type="text"
          placeholder="Cover Image URL"
          onChange={(e) => setCoverImage(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          value={coverImage}
          required
        />
        <div className="flex gap-4">
          <button
            className="bg-purple-600 text-white p-2 rounded-sm hover:bg-purple-700 w-[100px]"
            type="submit"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update"}
          </button>
          <button
            className="bg-gray-600 text-white p-2 rounded-sm hover:bg-gray-700 w-[100px]"
            type="button"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBlog;
