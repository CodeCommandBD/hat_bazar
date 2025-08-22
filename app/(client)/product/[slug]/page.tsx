import AddToCartButton from "@/components/Common/AddToCartButton";
import Container from "@/components/Common/Container";
import FavoriteButton from "@/components/Common/FavoriteButton";
import PriceView from "@/components/Common/PriceView";
import ProductCharacteristics from "@/components/Common/ProductCharacteristics";
import ImageView from "@/Page/SingleProduct/ImageView";
import ShareBadge from "@/Page/SingleProduct/ShareBadge";
import { Product } from "@/sanity.types";
import { getProductBySlug } from "@/sanity/Queries";
import { CornerDownLeft, StarIcon, Truck } from "lucide-react";
import React from "react";
import { RxBorderSplit,  } from "react-icons/rx";
import { FaRegQuestionCircle } from "react-icons/fa";
import { TbTruckDelivery } from "react-icons/tb";
import { FiShare2 } from "react-icons/fi";

interface Props {
  params: Promise<{ slug: string }>;
}

const SingleProductPage = async ({ params }: Props) => {
  const { slug } = await params;
  const product: Product = await getProductBySlug(slug);
  return (
    <div className="bg-white py-10">
      <Container>
        <ShareBadge product={product}></ShareBadge>
        <div className="flex flex-col md:flex-row gap-5 mt-10">
          <div className="w-full md:w-2/5">
            {product?.images && (
              <ImageView
                images={product?.images}
                stock={product?.stock}
              ></ImageView>
            )}
          </div>
          {/* RightSide */}
          {/* RightSide */}
          <div className="w-full md:w-3/5 flex flex-col gap-5">
            <div className="space-y-2 border-b border-b-gray-300 pb-5">
              <h3>{product?.name}</h3>
              <p>{product?.description}</p>
              <div className="flex items-center gap-0.5 text-xs ">
                {[...Array(5)].map((_, index) => (
                  <StarIcon
                    size={12}
                    className="text-purple-500"
                    fill={"#9C27B0"}
                    key={index}
                  ></StarIcon>
                ))}
                <p className="font-semibold">{`(120)`}</p>
              </div>
            </div>
            <div className="space-y-2 border-b border-b-gray-300 pb-5 ">
              <div className="">
                <PriceView
                  price={product?.price}
                  discount={product?.discount}
                  className="text-lg font-bold "
                ></PriceView>
              </div>

              <div>
                {product?.stock ? (
                  <p className="bg-purple-200 text-purple-800 inline px-4 py-2 rounded-md font-semibold text-xs">
                    In Stock
                  </p>
                ) : (
                  <p className="bg-red-200 text-red-800 inline px-4 py-2 rounded-md font-semibold text-xs">out OF stock</p>
                )}
              </div>
            </div>
            <div className="space-y-2 border-b border-b-gray-300 pb-5 flex items-center justify-center gap-2 ">
              <AddToCartButton product={product} className="rounded-md">
              </AddToCartButton>
              <FavoriteButton showProduct={true} product={product}></FavoriteButton>
            </div>
            <div className="space-y-2 border-b border-b-gray-300 pb-5 flex items-center justify-center gap-2 ">
              <ProductCharacteristics product={product}></ProductCharacteristics>
            </div>
            <div className="space-y-2 border-b border-b-gray-300 pb-5 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 text-sm text-purple-900 hover:text-purple-500 duration-300">
                  <RxBorderSplit className='text-lg'></RxBorderSplit>
                  <p>Compare color</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-purple-900 hover:text-purple-500 duration-300">
                  <FaRegQuestionCircle className='text-lg'></FaRegQuestionCircle>
                  <p>Ask a question</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-purple-900 hover:text-purple-500 duration-300">
                  <TbTruckDelivery className='text-lg'></TbTruckDelivery>
                  <p>Delivery & Return</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-purple-900 hover:text-purple-500 duration-300">
                  <FiShare2 className='text-lg'></FiShare2>
                  <p>Share</p>
                </div>
            </div>
            <div className="flex flex-col">
                <div className="border border-purple-600 border-b-0 p-3 flex items-center gap-2.5">
                  <Truck className="text-purple-500" size={30}></Truck>
                  <div>
                    <p className="text-base font-semibold ">Free Delivery</p>
                    <p className="text-sm text-gray-500 underline underline-offset-2">Enter Your Postal code for Delivery Availability</p>                
                  </div>
                </div>
                <div className="border border-purple-600 p-3 flex items-center gap-2.5">
                  <CornerDownLeft size={30} className="text-purple-500"></CornerDownLeft>
                  <div>
                    <p className="text-base font-semibold ">Free Delivery</p>
                    <p className="text-sm text-gray-500 underline underline-offset-2">Enter Your Postal code for Delivery Availability</p>                
                  </div>
                </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SingleProductPage;
