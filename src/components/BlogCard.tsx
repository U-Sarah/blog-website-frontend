import { MdOutlineArrowOutward } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

interface BlogCardProps {
  title: string;
  topic: string;
  author: string;
  date: string;
  image: string;
  content: string;
  description: string;
  authorImage?: string; // optional
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  topic,
  author,
  date,
  image,
  content,
  description,
  authorImage,
}) => {
  const navigate = useNavigate();
  const handleReadMore = () => {
    navigate("/blogs/:id"); 
  };
  return (
    <motion.div
      className="w-full lg:max-w-[400px] max-w-[350px] bg-white shadow-md p-4 overflow-hidden hover:shadow-lg transition-all duration-300 "
      whileHover={{ scale: 1.05 }}
      style={{ originX: 1, originY: 1 }}
    >
      {/* Blog Image */}
      <motion.img
        src={image || "https://via.placeholder.com/300x200"}
        alt="Blog thumbnail"
        className="w-full lg:h-48 h-38 object-cover"
        whileHover={{ scale: 1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="flex flex-col flex-grow mt-7">
        <p className="text-sm text-purple-600 font-medium ">{topic}</p>
        <h2 className="text-lg font-semibold text-black flex justify-between items-center mt-1">
          {title}
          <span className="text-black">
            <MdOutlineArrowOutward onClick={handleReadMore} />
          </span>
        </h2>

        <p className="text-sm text-gray-600 mt-2">{description}</p>
        <p className=" text-ellipsis text-gray-500 w-[320px]">{content}</p>

        <div className="flex items-center justify-between mt-auto pt-4">
          {/* Author Section */}
          <div className="flex items-center gap-2">
            {authorImage && (
              <img
                src={authorImage}
                alt={author}
                className="w-8 h-8 rounded-full object-cover"
              />
            )}
            <span className="text-sm font-medium text-gray-800">{author}</span>
          </div>
          <span className="text-xs text-gray-500">{date}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
