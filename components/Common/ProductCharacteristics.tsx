import { Product } from '@/sanity.types'
import { getBrand } from '@/sanity/Queries'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@radix-ui/react-accordion'
import React from 'react'

const ProductCharacteristics = async({product}:{product:Product}) => {
  const brand = await getBrand(product?.slug?.current as string)
  return (
    <Accordion type='single' collapsible className='w-full hover:bg-purple-100 p-3 rounded-md transition-colors duration-300'>
      <AccordionItem value='item-1' className='w-full'>
        <AccordionTrigger className='group flex w-full items-center justify-between font-bold'>
          <span>{product?.name}: characteristics</span>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 20 20'
            fill='currentColor'
            className='ml-2 h-4 w-4 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180'
            aria-hidden='true'
          >
            <path
              fillRule='evenodd'
              d='M5.23 7.21a.75.75 0 011.06.02L10 10.939l3.71-3.71a.75.75 0 111.06 1.061l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z'
              clipRule='evenodd'
            />
          </svg>
        </AccordionTrigger>
        
        <AccordionContent className='flex flex-col gap-1 '>
          <p className='flex items-center justify-between'>
            Brand:{" "}
            {brand && (
              <span className='font-semibold tracking-wide'>
                {
                  brand[0]?.brandName
                }
              </span>
            )}
          </p>
          <p className='flex items-center justify-between'>
            Collection:{" "}
            {brand && (
              <span className='font-semibold tracking-wide'>
               2025
              </span>
            )}
          </p>
          <p className='flex items-center justify-between'>
            Type:{" "}
            {brand && (
              <span className='font-semibold tracking-wide'>
               {product?.variant}
              </span>
            )}
          </p>
          <p className='flex items-center justify-between'>
            Stock:{" "}
            {brand && (
              <span className='font-semibold tracking-wide'>
               {product?.stock ? "Available": 'NotAvailable'}
              </span>
            )}
          </p>
          <p className='flex items-center justify-between'>
            Quantity:{" "}
            {brand && (
              <span className='font-semibold tracking-wide'>
               {product?.stock }
              </span>
            )}
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export default ProductCharacteristics
