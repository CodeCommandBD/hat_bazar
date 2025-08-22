import React from "react";
import Container from "./Container";
import Title from "./Title";
import Link from "next/link";
import { getAllBlogs } from "@/sanity/Queries";
import { Blog } from "@/sanity.types";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Calendar } from "lucide-react";
import dayjs from "dayjs";

const LatestBlogs = async () => {
  const blogs = await getAllBlogs();

  return (
    <Container className="mt-10 lg:mt-20 bg-white p-5 lg:p-7 rounded-md">
      <div className="flex items-center justify-between">
        <Title>Latest Blog</Title>
        <Link
          href={"/blog"}
          className="text-sm font-semibold hover:bg-purple-500 duration-300"
        >
          View all
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 my-5 lg:grid-cols-4 gap-3">
        {blogs?.map((blog: Blog) => (
          <div
            key={blog?._id}
            className="group border border-purple-300 rounded-md hover:border-purple-600 duration-300"
          >
            <div className="w-full h-64 overflow-hidden ">
              {blog?.mainImage && (
                <Link href={`/blog/${blog?.slug?.current}`}>
                  <Image
                    className="w-full h-full object-cover group-hover:scale-105 duration-300"
                    height={500}
                    width={500}
                    src={urlFor(blog?.mainImage).url()}
                    alt="blog Image"
                  ></Image>
                </Link>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-center gap-5 text-xs">
                <div className="flex items-center relative">
                  {blog?.blogcategories?.map((item, i) => (
                    <p
                      className="font-semibold text-gray-800 group-hover:text-purple-600 tracking-wide border-b-2 pb-1 border-b-purple-300 group-hover:border-b-purple-600 duration-300"
                      key={i}
                    >
                      {item?.title}
                    </p>
                  ))}
                </div>
                <p className="flex items-center gap-1 text-gray-800 relative hover:cursor-pointer group-hover:border-b-purple-600 border-b-2 border-b-purple-300 pb-1 duration-300">
                  <Calendar size={15}></Calendar>
                  {dayjs(blog?.publishedAt).format("MMMM D,YYYY")}
                </p>
              </div>
              <div>
                <Link
                  className="font-bold tracking-wide mt-5 line-clamp-2 hover:text-purple-700 duration-300"
                  href={`/blog/${blog?.slug?.current}`}
                >
                  {blog?.title}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default LatestBlogs;
