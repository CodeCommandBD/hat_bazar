"use client";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import {
  internalGroqTypeReferenceTo,
  SanityImageCrop,
  SanityImageHotspot,
} from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

interface Props {
  images?: Array<{
    asset?: {
      _ref: string;
      _type: "reference";
      _week?: boolean;
      [internalGroqTypeReferenceTo]?: "sanity.imageAsset";
    };
    hotspot?: SanityImageHotspot;
    crop?: SanityImageCrop;
    _type: "image";
    _key: string;
  }>;
  stock?: number;
}

const ImageView = ({ images = [], stock }: Props) => {
  const [active, setActive] = useState(images[0]);
  const [showModel, setShowMode] = useState(false);
  const [initialSlide, setInitialSlide] = useState(0);
  const openModal = (index: number) => {
    setInitialSlide(index);
    setShowMode(true);
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    setShowMode(false);
    document.body.style.overflow = "auto";
  };
  return (
    <>
      <div>
        <AnimatePresence mode="wait">
          <motion.div
            onClick={() =>
              openModal(images.findIndex((img) => img._key === active._key))
            }
            key={active?._key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-h-[550px] min-h-[450px] border object-contain border-gray-300 rounded-md group overflow-hidden group"
          >
            <Image
              width={700}
              height={700}
              src={urlFor(active).url()}
              alt="ProductImage"
              priority
              className={`w-full h-96 max-h-[550px] min-h-[500px] object-contain  rounded-md ${
                stock !== 0
                  ? "group-hover:scale-105  duration-300"
                  : "opacity-50 "
              }`}
            ></Image>
          </motion.div>
        </AnimatePresence>
        <div className="flex flex-wrap gap-2  items-center justify-center mt-5">
          {images?.map((image) => (
            <button
              onClick={() => setActive(image)}
              className={`border rounded-md overflow-hidden w-16 h-16 ${
                active._key === image?._key ? "ring-1 ring-purple-600" : ""
              }`}
              key={image?._key}
            >
              <Image
                src={urlFor(image).url()}
                alt={`Thumbnail ${image._key}`}
                width={100}
                height={100}
                className="w-full h-auto object-contain"
              ></Image>
            </button>
          ))}
        </div>
      </div>



      {/* modal */}
      {/* modal */}
      <AnimatePresence mode='wait'>
        {showModel && (
          <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 bg-opacity-80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
             initial={{ scale:0.9, opacity: 0 }}
             animate={{ scale:1, opacity: 1 }}
             exit={{ scale:0.9, opacity: 0 }}
             className="bg-white rounded-lg max-w-2xl w-full p-4 relative"
            >
              <button onClick={closeModal}
              className="absolute right-4 top-4  z-10 bg-white rounded-full p-1 shadow-md hover:bg-gray-100 duration-300"
              >
                <X></X>
              </button>
              <Carousel className="w-full" opts={{startIndex: initialSlide}}>
                <CarouselContent>
                    {images?.map((image)=>(
                        <CarouselItem key={image?._key}>
                            <div className="flex items-center justify-center h-[500px]">
                                <Image 
                                src={urlFor(image).url()}
                                alt={`Product image ${image?._key}`}
                                width={700}
                                height={700}
                                className="object-contain max-h-full"
                                >

                                </Image>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-0"></CarouselPrevious>
                <CarouselNext className="right-0"></CarouselNext>
              </Carousel>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ImageView;
