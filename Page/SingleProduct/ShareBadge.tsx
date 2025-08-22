'use client'
import { Product } from "@/sanity.types";
import React from "react";

import {FaPinterest} from 'react-icons/fa'
import {MdAddToPhotos} from 'react-icons/md'
import {RiMessengerFill, RiWhatsappFill} from 'react-icons/ri'

interface Props {
  product: Product;
}

const ShareBadge = ({ product }: Props) => {

    const handleCompare = ()=>{
        if(!product?.slug?.current){
            alert('hello')
        }
        window.location.href = `/compare?product=${product?.slug?.current}`
    }

  return (
    <div className="border border-gray-300 py-3 px-6 rounded-full items-center flex justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <p className="text-sm font-semibold">Share: </p>
        <div className="flex items-center gap-1">
            <RiMessengerFill></RiMessengerFill>
            <FaPinterest></FaPinterest>
            <RiWhatsappFill></RiWhatsappFill>
        </div>
      </div>
      <div>
        <button onClick={handleCompare} className="flex items-center gap-2 hover:text-purple-600 duration-300 cursor-pointer">
            <MdAddToPhotos></MdAddToPhotos>
            <p>Add to compare</p>
        </button>
      </div>
    </div>
  );
};

export default ShareBadge;
