import { Product } from "@/sanity.types";
import { image } from "@/sanity/image";
import Link from "next/link";
import React from "react";
import Title from "./Title";
import PriceView from "./PriceView";
import AddToCartButton from "./AddToCartButton";

interface Props {
  product: Product;
}
const ProductCard = ({ product }: Props) => {
  return (
    <div className="text-sm rounded-md group bg-white">
      <div className="relative overflow-hidden p-2">
        {product?.images && (
          <Link href={`/product/${product?.slug?.current}`}>
            <img
              loading="lazy"
              alt="productImage"
              className={`w-full h-64 object-contain  duration-300 overflow-hidden rounded-md ${
                product?.stock != 0 ? "hover:scale-105" : "opacity-50"
              }`}
              src={image(product?.images[0]).size(900, 700).url()}
            />
          </Link>
        )}
        {(product?.discount as number) > 0 && (
          <p className="absolute left-0 top-2 z-10 text-xs border border-l-0 bg-purple-800 text-white px-3 rounded-r-full font-semibold ">
            Save: BDT {' '}
            {Math.round(
              (product?.price as number) * ((product?.discount as number) / 100)
            )}{" "}
            {`(-${product?.discount})`}
          </p>
        )}
      </div>
      <div className="flex flex-col p-3 ">
        {product?.category && (
          <p className="uppercase line-clamp-1 text-xs font-medium text-gray-600">
            {product?.category
              ?.map((item: any) => item.title || "Category")
              .join(", ")}
          </p>
        )}
        <Title className="text-base font-semibold line-clamp-2 mt-2">
          {product?.name}
        </Title>
        <div className="flex items-center gap-2 my-2">
          <p className={`${product?.stock === 0 && "text-red-500"}`}>
            {product?.stock !== 0 ? "In Stock" : "Out of Stock"}
          </p>
          <p className="font-semibold text-purple-700">
            {(product?.stock as number) > 0 && product?.stock}
          </p>
        </div>
        <PriceView className="text-sm " price={product?.price} discount={product?.discount}></PriceView>
        <AddToCartButton product={product} className='w-2/3 mt-3'></AddToCartButton>
      </div>
    </div>
  );
};

export default ProductCard;
