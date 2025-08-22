"use client";
import { BarChart2, Heart, ShoppingCart, X } from "lucide-react";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const CartMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const items = 6;
  const favoriteProduct = 3;
  const cartCount = 2;
  const wishlistCount = 6;

  const handleClick = () => {
    setIsOpen(!isOpen)
  }
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 ">
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div 
          initial={{opacity:0, y:20}} 
          animate={{opacity:1, y:0}}
          exit={{opacity:0, y:20}}
          transition={{duration: 0.3}}
          className="flex flex-col gap-2">
            <Link href={"/cart"}>
              <div className="bg-gray-800 text-white p-4 rounded-full relative group duration-300 hover:bg-purple-600 cursor-pointer ">
                <ShoppingCart size={20}></ShoppingCart>
                {cartCount && (
                  <span className="absolute group-hover:bg-gray-800 flex items-center justify-center text-white text-sm font-semibold bg-purple-600 -top-1 -right-1 w-6 h-6 rounded-full duration-300">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
            <Link href={"/wishlist"} >
              <div className="bg-gray-800 text-white p-4 rounded-full relative group duration-300 hover:bg-purple-600 cursor-pointer ">
                <Heart size={20}></Heart>
                {wishlistCount > 0 && (
                  <span className="absolute group-hover:bg-gray-800 flex items-center justify-center text-white text-sm font-semibold bg-purple-600 -top-1 -right-1 w-6 h-6 rounded-full duration-300">
                    {wishlistCount}
                  </span>
                )}
              </div>
            </Link>
            <Link href={"/compare"} >
              <div className="bg-gray-800 text-white p-4 rounded-full relative group duration-300 hover:bg-purple-600 cursor-pointer ">
                <BarChart2 size={20}></BarChart2>
                {wishlistCount > 0 && (
                  <span className="absolute group-hover:bg-gray-800 flex items-center justify-center text-white text-sm font-semibold bg-purple-600 -top-1 -right-1 w-6 h-6 rounded-full duration-300">
                    {wishlistCount}
                  </span>
                )}
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-600 text-white p-4 rounded-full relative group hover:bg-gray-800 duration-300 cursor-pointer "
      >
        {isOpen ? (
          <X size={20}></X>
        ) : (
          <>
            <ShoppingCart size={20}></ShoppingCart>
            {cartCount && (
              <span className="absolute group-hover:bg-purple-600 flex items-center justify-center text-white text-sm font-semibold bg-gray-800 -top-1 -right-1 w-6 h-6 rounded-full duration-300">
                {cartCount}
              </span>
            )}
          </>
        )}
      </button>
    </div>
  );
};

export default CartMenu;
