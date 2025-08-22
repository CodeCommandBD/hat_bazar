import { getFeatured } from "@/sanity/Queries";
import React from "react";
import Container from "./Container";
import Title from "./Title";
import ProductCard from "./ProductCard";
import { Product } from "@/sanity.types";

const ProductGrid = async () => {
  const products = await getFeatured();

  return (
    <Container className="">
      <div>
        <div className="flex items-center justify-center text-center">
          <div>
            <Title className="font-bold">Featured Products</Title>
            <p className="mt-1 text-sm font-medium">
              Check & Get Your Desired Product!
            </p>
          </div>
        </div>
        <div className="grid  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-10 gap-3">
          {products?.map((product: Product) => (
            <ProductCard product={product} key={product?._id}></ProductCard>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default ProductGrid;
