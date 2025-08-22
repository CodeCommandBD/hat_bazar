import React from "react";
import FooterTop from "./FooterTop";
import Container from "./Container";
import Logo from "./Logo";
import SocialMedia from "./SocialMedia";
import { categoriesData, quickLinkData } from "@/Constants/Constant";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-black/95 border-t">
      <Container className="">
        <FooterTop></FooterTop>
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Logo></Logo>
            <p className="text-white my-5 text-sm">Discover curated furniture collections at Shoptech, blending style and comfort to elevate your living spaces.</p>
            <SocialMedia></SocialMedia>
          </div>
          {/* footer col 2 */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {
                quickLinkData.map((item)=>(
                  <li key={item?.title}>
                    <Link href={`/category/${item?.href}`} className="text-gray-200 hover:text-purple-400 text-sm font-medium duration-300 capitalize">
                      {item?.title}
                    </Link>
                  </li>
                ))
              }
            </ul>
          </div>
          {/* footer col 3 */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Categories</h3>
            <ul className="space-y-3">
              {
                categoriesData.map((item)=>(
                  <li key={item?.title}>
                    <Link href={`/category/${item?.href}`} className="text-gray-200 hover:text-purple-400 text-sm font-medium duration-300 capitalize">
                      {item?.title}
                    </Link>
                  </li>
                ))
              }
            </ul>
          </div>
          {/* footer col 4 */}
          <div>
            <div className="flex flex-col gap-4 mt-4">
              <h3 className="font-semibold text-gray-200">Newsletter</h3>
              <p className="text-sm font-normal text-gray-300">Subscribe to our newsletter to receive updates and exclusive offers.</p>
            </div>
            <form className="space-y-3 my-4">
              <input 
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-gray-200 placeholder:text-gray-400 text-white"
              />
              <button className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-purple-800 duration-300">
                SubScribe
              </button>
            </form>
          </div>
        </div>
          <div className="flex items-center justify-center w-full border-t py-5">
            <p className="text-gray-300 text-sm md:text-md">&copy; {new Date().getFullYear()}{" "} <span className="font-bold text-purple-500 uppercase tracking-wide">CodeCommandBD . </span>All rights reserved.</p>
          </div>
      </Container>
    </footer>
  );
};

export default Footer;
