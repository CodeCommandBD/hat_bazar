import Container from '@/components/Common/Container'
import Title from '@/components/Common/Title'
import { Category } from '@/sanity.types'
import { urlFor } from '@/sanity/lib/image'
import { ChartArea, FileQuestion, Laptop, Settings } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

interface Props{
  categories: Category[]
}

const Data =[
  {
    title:'Laptop Finder',
    description:'Find Your Laptop Easily',
    icon: <Laptop className='w-5 h-5 md:w-6 md:h-6'></Laptop>
  },
  {
    title:'Raise a Complain',
    description:'Share your experience',
    icon: <ChartArea className='w-5 h-5 md:w-6 md:h-6'></ChartArea>
  },
  {
    title:'Online Support',
    description:'Get Online Support',
    icon: <FileQuestion className='w-5 h-5 md:w-6 md:h-6'></FileQuestion>
  },
  {
    title:'Service Center',
    description:'Repair Your Device',
    icon: <Settings className='w-5 h-5 md:w-6 md:h-6'></Settings>
  },
]

const HomeCategory = ({categories}:Props) => {
  return (
    <Container className='mt-10'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
          {
            Data?.map((item)=>(
              <div key={item?.title} className='py-3 px-5 flex items-center justify-center gap-3 border border-gray-300 bg-white hover:border-purple-600 duration-300 rounded-md cursor-pointer'>
                <div className='bg-purple-600 text-white p-2 rounded-full'>
                {item?.icon}
                </div>
                <div>
                  <h2 className='font-semibold text-md leading-6'>{item?.title}</h2>
                  <p className='font-normal text-sm leading-5'>{item?.description}</p>
                </div>
              </div>
            ))
          }
        </div>
        {/* Feature Category */}
        <div className='text-center space-y-1.5 my-5 md:my-10'>
          <Title>Featured Category</Title>
          <p className=''>Get Your Desired Product from Featured Category!</p>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4'>
          {categories?.map((item, i)=>(
            <Link href={`/category/${item?.slug?.current}`} key={item?._id} className='flex flex-col items-center justify-center bg-white py-5 px-3 rounded-md border hover:border-purple-600 duration-300  cursor-pointer'>
              {item?.image && 
                <div className='w-10 h-10 md:w-12 md:h-12'>
                    <Image 
                    width={500}
                    height={500}
                    className='w-full h-full'
                    src={urlFor(item?.image).url()} 
                    alt={item?._id}
                    
                    ></Image>
                </div>}
                <p className='font-semibold leading-5 mt-2'>{item?.title}</p>
            </Link>
          ))}
          
        </div>
    </Container>
  )
}

export default HomeCategory
