import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import BlogList from "@/components/BlogList";
const Home = () => {
    const btnText = [
        {
            title: "Explore Articles",
            path: "/blogs",
            bgColor: "bg-purple-300",
        },
        {
            title: "Learn More",
            path: "/about",
            bgColor: "bg-white",
        },
    ];
    return (_jsxs("div", { className: "min-h-screen ", children: [_jsx("section", { className: "bg-gray-50 px-8 py-20", children: _jsxs("div", { className: "mx-auto max-w-7xl flex flex-col items-center justify-center text-center ", children: [_jsxs("h1", { className: "text-6xl font-bold text-center mt-10 text-blue-950", children: ["Welcome to ", _jsx("span", { className: "text-purple-300", children: "BlogSpace" })] }), _jsx("p", { className: "text-blue-950 text-xl lg:text-2xl max-w-2xl mx-auto mt-3", children: "Discover insightful articles, creative stories, and thought provoking contents that inspires and informs." }), _jsx("div", { className: "flex flex-col lg:flex-row gap-4", children: btnText.map((item, index) => (_jsx("button", { className: `${item.bgColor} px-3.5 py-1.5 rounded-md font-semibold text-blue-950 shadow-lg mt-5 cursor-pointer`, children: _jsx(Link, { to: item.path, children: item.title }) }, index))) })] }) }), _jsxs("section", { className: "px-8 py-30", children: [_jsxs("div", { className: "mx-auto max-w-6xl flex flex-col items-center justify-center text-center", children: [_jsx("h2", { className: "text-blue-950 text-4xl font-bold ", children: "Featured Blogs" }), _jsx("p", { className: "max-w-2xl mx-auto text-xl text-blue-950", children: "Dive into our most popular and recent posts covering all ranges of aspects in the industry." })] }), _jsx(BlogList, {}), _jsx("div", { className: "text-center mt-12", children: _jsx("button", { className: "bg-white px-3 py-2 border-gray-900 rounded-lg shadow-md text-blue-950", children: _jsx(Link, { to: "/blogs", children: "View All Blogs" }) }) })] })] }));
};
export default Home;
