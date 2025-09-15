import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
const ReadMore = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/blogs/${id}`);
                setBlog(res.data);
            }
            catch (error) {
                console.log(error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchBlog();
    }, [id]);
    if (loading)
        return _jsx("p", { children: "Loading..." });
    if (!blog)
        return _jsx("p", { children: "Blog not found" });
    return (_jsxs("div", { className: "bg-purple-50 h-screen", children: [_jsx("h1", { className: "text-3xl", children: blog.title }), _jsxs("p", { children: ["By ", blog.author || "Unknown"] }), _jsx("div", { children: blog.content }), _jsxs("p", { children: ["Likes: ", blog.likes || 0] })] }));
};
export default ReadMore;
