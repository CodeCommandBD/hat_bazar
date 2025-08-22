import { AlignLeft } from 'lucide-react'
import React from 'react'

const MobileMenu = () => {
  return (
    <div className='lg:hidden'>
      <button className='hover:text-purple-500 duration-300'>
            <AlignLeft></AlignLeft>
      </button>
    </div>
  )
}

export default MobileMenu
