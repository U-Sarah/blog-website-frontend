import { motion } from "motion/react";

const BlogCardSkeleton = () => {
  return (
    <motion.div
      className="w-full lg:max-w-[400px] max-w-[350px] bg-white shadow-md p-4 overflow-hidden animate-pulse"
    >
      {/* Image Skeleton */}
      <div className="w-full lg:h-48 h-38 bg-gray-300 rounded"></div>

      {/* Content Skeleton */}
      <div className="flex flex-col flex-grow mt-7">
        {/* Topic */}
        <div className="h-4 bg-gray-300 rounded w-20 mb-2"></div>
        
        {/* Title */}
        <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>
        
        {/* Description */}
        <div className="space-y-2 mt-2">
          <div className="h-4 bg-gray-300 rounded w-full"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6"></div>
        </div>

        {/* Content preview */}
        <div className="mt-2">
          <div className="h-4 bg-gray-300 rounded w-full"></div>
        </div>

        {/* Author and Date Section */}
        <div className="flex items-center justify-between mt-auto pt-4">
          <div className="flex items-center gap-2">
            {/* Author circle */}
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            {/* Author name */}
            <div className="h-4 bg-gray-300 rounded w-24"></div>
          </div>
          {/* Date */}
          <div className="h-3 bg-gray-300 rounded w-16"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCardSkeleton;