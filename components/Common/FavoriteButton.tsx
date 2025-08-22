import { Product } from '@/sanity.types'
import { Heart } from 'lucide-react'
import React from 'react'

interface Props{
  product: Product
  showProduct?: boolean
}

const FavoriteButton = ({product, showProduct = false}:Props) => {
  return (
    <>
     <button className='group relative hover:text-purple-600 duration-300 border border-purple-600 rounded-sm p-1.5'>
        <Heart fill='#fff' className='text-purple-600 group-hover:text-purple-600 duration-300'></Heart>
      </button> 
    </>
  )
}

export default FavoriteButton
