// import { useState } from "react";
import BlogList from "../components/BlogList.tsx";
import Header from "../components/Header.tsx";


const Home = () => {
  // const [filterBlogs, setFilterBlogs] = useState([]);
  return (
    <div>
      <Header   />
      <BlogList  />
    </div>
  );
};

export default Home;
