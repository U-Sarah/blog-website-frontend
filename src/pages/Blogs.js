import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import { useState } from "react";
import BlogList from "../components/BlogList.tsx";
import Header from "../components/Header.tsx";
const Home = () => {
    // const [filterBlogs, setFilterBlogs] = useState([]);
    return (_jsxs("div", { children: [_jsx(Header, {}), _jsx(BlogList, {})] }));
};
export default Home;
