import { SlPeople } from "react-icons/sl";
import about from "@/assets/about.jpg";

import { FiBookOpen } from "react-icons/fi";

import { IoMdHeartEmpty } from "react-icons/io";

import { Link } from "react-router-dom";
const About = () => {
  const mission = [
    {
      icon: <FiBookOpen />,
      title: "Quality Content",
      desc: "Every article is carefully researched, thoughtfully written, and thoroughly reviewed to ensure we deliver value with every read.",
      bgColor: "bg-purple-300",
    },
    {
      icon: <SlPeople />,
      title: "Community First",
      desc: "We believe in building genuine connections and fostering meaningful discussions that benefit everyone in our community.",
      bgColor: "bg-purple-500 text-white",
    },
    {
      icon: <IoMdHeartEmpty />,
      title: "Authentic Voice",
      desc: "We stay true to our values and maintain an authentic voice that resonates with real people facing real challenges.",
      bgColor: "bg-purple-500 text-white",
    },
  ];

  const btnText = [
    {
      title: "Read our blogs",
      path: "/blogs",
      bgColor: "bg-purple-500",
    },
    {
      title: "Get in Touch",
      path: "/blogs",
      bgColor: "bg-white",
    },
  ];
  return (
    <div className="min-h-screen">
      <section
        className=" bg-cover  px-8 py-20"
        style={{ backgroundImage: `url(${about})` }}
      >
        {/* <div className="absolute bg-black/30 inset-0"></div> */}
        <div
          className="mx-auto max-w-7xl flex flex-col items-center text-center"
          data-aos="zoom-in"
        >
          <h1 className="text-6xl font-bold text-center mt-10 text-white">
            About <span className="text-white">BlogSpace</span>
          </h1>
          <p className="text-white text-xl lg:text-2xl max-w-2xl mx-auto mt-3">
            We're passionate about creating meaningful content that inspires,
            educates and connects people from all walks of life.
          </p>
        </div>
      </section>

      {/* story section */}
      <section className="grid lg:grid-cols-2 gap-12  items-center justify-center py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-purple-950">
            Our Story
          </h2>
          <div
            className="space-y-4 text-lg w-full max-w-[800px]"
            data-aos="zoom-out-right"
          >
            <p>
              BlogSpace was born from a simple idea: the stories behind
              innovation are just as important as the innovation itself. What
              started as a small personal blog has grown into a vibrant
              community of developers, designers, and thinkers who share their
              deep insights on technology, digital trends, modern design
              principles, and even the future of lifestyle and work.
            </p>

            <p>
              We believe in the power of authentic storytelling and the
              importance of creating content that not only informs on the latest
              tech breakthroughs but also inspires action across all fields. Our
              mission is to provide a platform where diverse voices can be
              heard, complex conversations about AI and gadgets can flourish,
              and truly meaningful dialogue can bridge the gap between code and
              culture.
            </p>

            <p>
              Whether you're here to learn something new about a programming
              language, find inspiration for your next project, or simply enjoy
              a thought-provoking read, we're committed to delivering
              high-quality content that focuses primarily on technology but adds
              undeniable value to your understanding of our interconnected,
              rapidly changing world.
            </p>
          </div>
        </div>
        <div className="relative" data-aos="zoom-out-left">
          <img
            src="/collab.jpg"
            alt="collaboration"
            className="rounded-lg shadow-lg w-full max-w-[600px]"
          />
        </div>
      </section>

      {/* mission section */}
      <section className="py-16 px-4 bg-gray-100">
        <div
          className="items-center mx-auto max-w-4xl text-center"
          data-aos="fade-left"
          data-aos-anchor="#example-anchor"
          data-aos-offset="500"
          data-aos-duration="500"
        >
          <h2 className="text-3xl lg:text-4xl text-purple-950 font-bold mb-6">
            Our Mission
          </h2>
          <div className="border-gray-400 border px-5 py-7 rounded-lg shadow-sm flex flex-col items-center justify-center text-center">
            <blockquote className="text-xl lg:text-2xl w-full max-w-[700px] font-medium italic text-balance text-blue-950">
              "To create a space where knowledge meets creativity, where stories
              inspire action, and where every reader leaves with something
              valuable - whether that's a new perspective, practical skills, or
              simply a moment of inspiration."
            </blockquote>
          </div>
        </div>
      </section>

      {/* what we stand for */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-3xl lg:text-4xl text-purple-950 font-bold">
            What We Stand For
          </h2>
          <div className="grid lg:grid-cols-3 gap-6 py-10">
            {mission.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center"
              >
                <div className={`${item.bgColor} p-4 rounded-full mb-5`}>
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-blue-950 text-xl font-semibold mb-5">
                  {item.title}
                </h3>
                <p className="text-blue-950 text-md">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* join us */}
      <section className="py-16 px-4 bg-gray-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl text-purple-950 mb-5 font-bold">
            Join Our Journey
          </h2>
          <p className="text-lg text-center text-white">
            Ready to be part of our growing community? Start by exporing our
            latest blogs or get in touch to share your own story.
          </p>
          <div className="flex flex-col justify-center items-center lg:flex-row gap-4">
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
    </div>
  );
};

export default About;
