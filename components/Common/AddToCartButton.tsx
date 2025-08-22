import { cn } from '@/lib/utils'
import { Product } from '@/sanity.types'
import { ShoppingCart } from 'lucide-react'
import React from 'react'
interface Props{
    product: Product,
    className: string,
}

const AddToCartButton = ({product, className}:Props) => {
  return (
    <button className={cn('w-full py-2 px-4 bg-purple-600 text-white rounded-full flex items-center gap-3 justify-center hover:bg-purple-700 duration-300 cursor-pointer m-0',className)}>
      <ShoppingCart size={16}></ShoppingCart>
      Add To Cart
    </button>
  )
}

export default AddToCartButton
