import { User } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Account = () => {
  return (
    <Link href={'/account/account'} className='flex items-center justify-end group gap-2.5'>
      <User className='text-white hover:text-purple-500 lg:text-purple-500 w-6 h-6 duration-300 transition-all lg:group-hover:text-white' ></User>
      <div className='hidden lg:flex flex-col '>
        <h3 className='font-bold text-white'>Account</h3>
        <p className='text-xs whitespace-nowrap'>Login/Register</p>
      </div>
    </Link>
  )
}

export default Account