import { Gift } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Offer = () => {
  return (
    <Link href={'/offer'} className='hidden lg:flex items-center justify-end group gap-2.5'>
      <Gift className='text-purple-500 w-6 h-6 duration-300 transition-all group-hover:text-white' ></Gift>
      <div className='flex flex-col '>
        <h3 className='font-bold text-white'>Shop</h3>
        <p className='text-xs whitespace-nowrap'>Latest Offers</p>
      </div>
    </Link>
  )
}

export default Offer
