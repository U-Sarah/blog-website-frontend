import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [topics, setTopics] = useState<string[]>([]);
  const [topicsLoading, setTopicsLoading] = useState(true);

  useEffect(() => {
    const fetchTopics = async () => {
      const baseURL = import.meta.env.VITE_BASE_URL;
      try {
        const response = await axios.get(`${baseURL}/blogs/topics`);
        console.log("Topics response:", response.data);
        setTopics(response.data);
      } catch (error) {
        console.error("Error  fetching topics:", error);
        setTopics(["Technology", "Design", "Web Development", "Other"]);
      } finally {
        setTopicsLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to create a blog.");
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
      publishDate: date,
      coverImage: image,
    };
    try {
      const response = await axios.post(`${baseURL}/blogs/post`, blogData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Blog created:", response.data);
      console.log("Blog has userId?", response.data.blog?.userId);

      setTitle("");
      setContent("");
      setImage("");
      setAuthor("");
      setDate("");
      setDescription("");
      setTopic("");
      setTitle("");
      setSuccess("Blog created successfully!");
      setShowModal(true);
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

  return (
    <div className="bg-purple-50 justify-center items-center flex h-screen ">
      {error && <p className="text-red-500">{error}</p>}
      <form
        onSubmit={handleSubmit}
        className="items-center justify-center flex flex-col bg-white p-9 space-y-4 shadow-xl rounded-lg w-full max-w-2xl m-auto"
      >
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm  z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md text-center animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-green-600">
                Success!
              </h2>
              <p className="mb-4">{success}</p>
              <button
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
                onClick={() => {
                  setShowModal(false);
                  navigate("/dashboard");
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
        <h1 className="text-2xl font-bold text-center text-purple-500">
          CREATE BLOG
        </h1>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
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
        /> */}
        <textarea
          name="Decription"
          placeholder="Description"
          id=""
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
        ></textarea>
        <textarea
          name=""
          placeholder="Blog"
          id=""
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          onChange={(e) => setContent(e.target.value)}
          value={content}
        ></textarea>
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
        />
        <input
          type="date"
          name=""
          id=""
          placeholder="Publish Date"
          onChange={(e) => setDate(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          value={date}
        />
        <input
          type="text"
          placeholder="Image"
          onChange={(e) => setImage(e.target.value)}
          className="border border-gray-400 rounded-sm w-full p-2 focus:outline-none"
          value={image}
        />
        <button
          className="bg-purple-600 text-white p-2 rounded-sm hover:bg-purple-700 w-[100px]"
          type="submit"
          disabled={loading}
        >
          {loading ? "Loading..." : "Create"}
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;
