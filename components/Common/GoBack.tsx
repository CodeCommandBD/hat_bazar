'use client'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const GoBack = () => {
    const router = useRouter()
  return (
    <div className='absolute top-5 left-5 md:top-10 md:left-10'>
      <button onClick={()=>router?.back()} className='flex items-center gap-1 text-purple-400 hover:text-purple-300 duration-300 cursor-pointer'>
        <ChevronLeft size={18}></ChevronLeft>
        <span>Go Back</span>
      </button>
    </div>
  )
}

export default GoBack
