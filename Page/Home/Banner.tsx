import Container from "@/components/Common/Container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getBanner } from "@/sanity/Queries";
import { Banner } from "@/sanity.types";
import React from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import CompareProduct from "@/components/Common/CompareProduct";
import { smallBanner } from "@/Assets/Assets";

const BannerComponent = async () => {
  const banner = await getBanner();

  return (
    <Container className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-5">
      <div className="w-full lg:col-span-3">
        <Carousel className="relative w-full rounded-md overflow-hidden">
          <CarouselContent className="">
            {banner?.map((item: Banner, i: number) => (
              <CarouselItem key={i}>
                <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
                  {item?.image && (
                    <Image
                      fill
                      src={urlFor(item?.image).url()}
                      alt={item?.name || 'Banner'}
                      className="w-full h-full object-cover"
                    ></Image>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute bottom-12 left-1/2">
            <CarouselPrevious></CarouselPrevious>
            <CarouselNext></CarouselNext>
          </div>
        </Carousel>
      </div>
      <div className="hidden lg:flex flex-col gap-5 h-full">
            <CompareProduct></CompareProduct>
            <div className="relative rounded-md overflow-hidden h-1/2">
              <Image 
                src={smallBanner}
                alt="small Banner"
                priority
                fill
                className="object-cover"
              ></Image>
            </div>
      </div>
    </Container>
  );
};

export default BannerComponent;
