import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import axios from "axios";
const CreateBlog = () => {
    const [title, setTitle] = useState("");
    const [topic, setTopic] = useState("");
    const [description, setDescription] = useState("");
    const [content, setContent] = useState("");
    const [author, setAuthor] = useState("");
    const [date, setDate] = useState("");
    const [image, setImage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        const token = localStorage.getItem("token");
        if (!token) {
            setError("You must be logged in to create a blog.");
            setLoading(false);
            return;
        }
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
            const response = await axios.post("http://localhost:3000/blogs/post", blogData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            console.log("Blog created:", response.data);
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
        }
        catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message || "Something went wrong");
            }
            else {
                setError("An unexpected error occurred");
            }
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "bg-purple-50 justify-center items-center flex h-screen ", children: [error && _jsx("p", { className: "text-red-500", children: error }), _jsxs("form", { onSubmit: handleSubmit, className: "items-center justify-center flex flex-col bg-white p-9 space-y-4 shadow-xl rounded-lg w-full max-w-2xl m-auto", children: [showModal && (_jsx("div", { className: "fixed inset-0 flex items-center justify-center backdrop-blur-sm  z-50", children: _jsxs("div", { className: "bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md text-center animate-fadeIn", children: [_jsx("h2", { className: "text-xl font-semibold mb-4 text-green-600", children: "Success!" }), _jsx("p", { className: "mb-4", children: success }), _jsx("button", { className: "bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition", onClick: () => setShowModal(false), children: "Close" })] }) })), _jsx("h1", { className: "text-2xl font-bold text-center text-purple-500", children: "CREATE BLOG" }), _jsx("input", { type: "text", placeholder: "Title", value: title, onChange: (e) => setTitle(e.target.value), className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none" }), _jsx("input", { type: "text", placeholder: "Topic", value: topic, onChange: (e) => setTopic(e.target.value), className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none" }), _jsx("textarea", { name: "Decription", placeholder: "Description", id: "", className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none", onChange: (e) => setDescription(e.target.value), value: description }), _jsx("textarea", { name: "", placeholder: "Blog", id: "", className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none", onChange: (e) => setContent(e.target.value), value: content }), _jsx("input", { type: "text", placeholder: "Author", value: author, onChange: (e) => setAuthor(e.target.value), className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none" }), _jsx("input", { type: "date", name: "", id: "", placeholder: "Publish Date", onChange: (e) => setDate(e.target.value), className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none", value: date }), _jsx("input", { type: "text", placeholder: "Image", onChange: (e) => setImage(e.target.value), className: "border border-gray-400 rounded-sm w-full p-2 focus:outline-none", value: image }), _jsx("button", { className: "bg-purple-600 text-white p-2 rounded-sm hover:bg-purple-700 w-[100px]", type: "submit", disabled: loading, children: loading ? "Loading..." : "Create" })] })] }));
};
export default CreateBlog;
