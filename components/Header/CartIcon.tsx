'use client'
import useCartStore from '@/Store'
import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const CartIcon = () => {
  const {items} = useCartStore()
  return (
    <Link href={'/cart'} className='flex items-center justify-end group gap-2.5'>
    <span className='relative'>
        <ShoppingBag className='text-white hover:text-purple-500 lg:text-purple-500 w-6 h-6 duration-300 transition-all lg:group-hover:text-white'></ShoppingBag>
        <span className='absolute -top-1 -right-1 bg-purple-600 w-4 h-4 flex text-xs items-center justify-center text-white rounded-full'>{items?.length ? items?.length : 0}</span>
    </span>
      <div className='hidden lg:flex flex-col '>
        <h3 className='font-bold text-white'>Cart</h3>
        <p className='text-xs whitespace-nowrap capitalize'>view Cart</p>
      </div>
    </Link>
  )
}

export default CartIcon
