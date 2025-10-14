import { Link } from "react-router-dom";
import BlogList from "@/components/BlogList";
import blog from "@/assets/blog.jpg";
const Home = () => {
  const btnText = [
    {
      title: "Explore Articles",
      path: "/blogs",
      bgColor: "bg-purple-500",
      hover: "bg-transparent",
    },
    {
      title: "Learn More",
      path: "/about",
      hover: "bg-purple-500",
      // bgColor: "bg-white",
    },
  ];
  return (
    <div className="min-h-screen ">
      {/* header */}
      <section
        className=" bg-center bg-cover  bg-no-repeat relative px-8 py-20"
        style={{ backgroundImage: `url(${blog})` }}
      >
        <div className="absolute inset-0 bg-black/30 transition-all group-hover:bg-black/50 duration-500"></div>
        <div className="relative z-10 mx-auto max-w-7xl flex flex-col items-center justify-center text-center ">
          <h1
            className="text-6xl font-bold text-center mt-10 text-white"
            data-aos="fade-left"
          >
            Welcome to <span className="text-white">BlogSpace</span>
          </h1>
          <p
            className="text-white text-md lg:text-lg max-w-2xl mx-auto mt-3"
            data-aos="fade-right"
          >
            Dive into insightful articles, practical analyses, and truly
            thought-provoking content that explores the cutting edge of modern
            technology. We go beyond the headlines to deliver creative stories
            and deep dives on AI, robotics, software development, and the
            digital innovations shaping tomorrow. Get inspired, stay informed,
            and understand the future—one compelling tech article at a time.
          </p>
          <div
            className="flex flex-col lg:flex-row gap-4"
            data-aos="fade-down-left"
          >
            {btnText.map((item, index) => (
              <button
                key={index}
                className={` ${item.bgColor} hover:${item.hover} text-white border-white border px-3.5 py-1.5  font-semibold  shadow-lg mt-5 cursor-pointer`}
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
        <div className="mt-5" data-aos="fade-down">
          <BlogList />
        </div>
        <div className="text-center mt-12" data-aos="fade-in">
          <button className="bg-white hover:bg-purple-500 hover:text-white px-3 py-2 border-gray-900 rounded-lg shadow-md text-blue-950">
            <Link to="/blogs">View All Blogs</Link>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
