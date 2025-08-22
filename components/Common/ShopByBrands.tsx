import React from "react";
import Container from "./Container";
import Title from "./Title";
import Link from "next/link";
import { getAllBrands } from "@/sanity/Queries";
import { Brand } from "@/sanity.types";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { GitCompareArrows, Headset, ShieldCheck, Truck } from "lucide-react";


const extraData = [
  {
    title:"Free Delivery",
    description: "Free Shipping over BDT 100",
    icon: <Truck size={45}></Truck>
  },
  {
    title:"Free Return",
    description: "Free Shipping over BDT 100",
    icon: <GitCompareArrows size={45}></GitCompareArrows>
  },
  {
    title:"Customer Support",
    description: "Friendly 27/7 customer support",
    icon: <Headset size={45}></Headset>
  },
  {
    title:"Money Back Guarantee",
    description: "Quality checked by our team",
    icon: <ShieldCheck size={45}></ShieldCheck>
  },
]

const ShopByBrands = async () => {
  const brands = await getAllBrands();
  

  return (
    <Container className="mt-10 lg:mt-20 bg-white p-5 lg:p-7 rounded-md">
      <div className="flex items-center justify-between">
        <Title>Shop By Brands</Title>
        <Link
          href={"/shop"}
          className="text-sm font-semibold hover:bg-purple-500 duration-300"
        >
          View all
        </Link>
      </div>

      {/* brand icon  */}
      {/* brand icon  */}

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-4 lg:gap-6 mt-5 mb-20">
        {brands?.map((brand: Brand) => (
          <Link
            className="border hover:border-purple-500 w-30 h-30 flex items-center justify-center rounded-md overflow-hidden duration-300  cursor-pointer "
            href={{
              pathname: "/shop",
              query: { brand: brand?.slug?.current },
            }}
            key={brand?.title}
          >
            {brand?.image && (
              <Image
                className="w-26 h-26 object-contain"
                width={250}
                height={250}
                src={urlFor(brand?.image).url()}
                alt="brandImage"
              />
            )}
          </Link>
        ))}
      </div>

      {/* Service */}
      {/* Service */}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {extraData?.map((item)=>(
          <div className="flex items-center gap-3 group" key={item?.title} >
            <span className="group-hover:text-purple-600 duration-300 text-gray-600">{item?.icon}</span>
            <div className="text-sm">
              <h3 className="text-gray-700 font-bold capitalize ">{item?.title}</h3>
              <p className="text-gray-600">{item?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default ShopByBrands;
