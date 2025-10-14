// import { useState } from "react";
import BlogList from "../components/BlogList.tsx";
import Header from "../components/Header.tsx";

const Home = () => {
  // const [filterBlogs, setFilterBlogs] = useState([]);
  return (
    <div className="">
      {/* <div className="relative w-full h-screen bg-no-repeat bg-cover bg-[url('./blog.jpg')]">
        <div className="absolute inset-0 bg-black/50 hover:bg-black/70 transition-all"></div>
        <div className="absolute inset-0"> */}

        <Header />
        <BlogList />
        </div>
    //   </div>
    // </div>
  );
};

export default Home;
