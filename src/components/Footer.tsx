import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
const Footer = () => {
  const footerItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Blogs",
      path: "/blogs",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];
  const footerIcons = [
    {
      name: "Facebook",
      icon: <FaFacebook className="w-6 h-6" />,
    },
    {
      name: "Instagram",
      icon: <FaInstagram className="w-6 h-6" />,
    },
    {
      name: "Twitter",
      icon: <FaTwitter className="w-6 h-6" />,
    },
    {
      name: "Whatsapp",
      icon: <FaWhatsapp className="w-6 h-6" />,
    },
  ];
  return (
    <footer className="flex flex-col gap-6 justify-center items-center text-center px-8 py-18 bg-gray-300">
      <div className="flex items-center gap-2">
        <p className="bg-purple-300 px-2  rounded-md text-xl font-bold">B</p>
        <p className="text-2xl font-bold text-blue-950">BlogSpace</p>
      </div>
      <div className="flex gap-8">
        {footerItems.map((item, index) => (
          <Link key={index} to={item.path} className="text-lg text-gray-500">
            {item.name}
          </Link>
        ))}
      </div>
      <div className="flex gap-5">
        {footerIcons.map((item, index) => (
          <div key={index}>
            <p className="text-purple-500"> {item.icon}</p>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
