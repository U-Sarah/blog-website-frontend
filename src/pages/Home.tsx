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
  return (
    <div className="min-h-screen ">
      {/* header */}
      <section className="bg-gray-50 px-8 py-20">
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-center text-center ">
          <h1 className="text-6xl font-bold text-center mt-10 text-blue-950">
            Welcome to <span className="text-purple-300">BlogSpace</span>
          </h1>
          <p className="text-blue-950 text-xl lg:text-2xl max-w-2xl mx-auto mt-3">
            Discover insightful articles, creative stories, and thought
            provoking contents that inspires and informs.
          </p>
          <div className="flex flex-col lg:flex-row gap-4">
            {btnText.map((item, index) => (
              <button
                key={index}
                className={`${item.bgColor} px-3.5 py-1.5 rounded-md font-semibold text-blue-950 shadow-lg mt-5 cursor-pointer`}
              >
                <Link to={item.path}>{item.title}</Link>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* featured blogs */}
      <section className="px-8 py-30">
        <div className="mx-auto max-w-6xl flex flex-col items-center justify-center text-center">
          <h2 className="text-blue-950 text-4xl font-bold ">Featured Blogs</h2>
          <p className="max-w-2xl mx-auto text-xl text-blue-950">
            Dive into our most popular and recent posts covering all ranges of
            aspects in the industry.
          </p>
        </div>
        <BlogList />
        <div className="text-center mt-12">
          <button className="bg-white px-3 py-2 border-gray-900 rounded-lg shadow-md text-blue-950">
            <Link to="/blogs">View All Blogs</Link>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
