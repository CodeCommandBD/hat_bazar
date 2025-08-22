import { Zap } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Deal = () => {
  return (
    <Link href={'/deal'} className='hidden lg:flex items-center justify-end group gap-2.5'>
      <Zap className='text-purple-500 w-6 h-6 duration-300 transition-all group-hover:text-white' ></Zap>
      <div className='flex flex-col '>
        <h3 className='font-bold text-white'>TV Deal</h3>
        <p className='text-xs whitespace-nowrap'>Special Deal</p>
      </div>
    </Link>
  )
}

export default Deal
Deal