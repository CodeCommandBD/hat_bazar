'use client'
import { Product } from '@/sanity.types'
import { Search } from 'lucide-react'
import React, { useRef, useState } from 'react'

const CompareProduct = () => {
    const [productOne, setProductOne] = useState<Product | null > (null)
    const [productTwo, setProductTwo] = useState<Product | null > (null)
    const [searchOne, setSearchOne] = useState('')
    const [searchTwo, setSearchTwo] = useState('')
    const [productsOne, setProductsOne] = useState<Product[]>([])
    const [productsTwo, setProductsTwo] = useState<Product[]>([])
    const [loadingOne, setLoadingOne] = useState(false)
    const [loadingTwo, setLoadingTwo] = useState(false)
    const [showResultOne, setShowResultOne] = useState(false)
    const [showResultTwo, setShowResultTwo] = useState(false)
    const searchRefOne = useRef<HTMLDivElement>(null)
    const searchRefTwo = useRef<HTMLDivElement>(null)
  return (
    <div className='bg-yellow-100 rounded-md p-4 flex flex-col justify-center items-center h-1/2'>
      <div className='text-center'>
        <h3 className='font-semibold'>Compare Products</h3>
        <p className='text-sm'>Choose Two Products to Compare</p>
      </div>
      <div className='space-y-2 w-full mt-2'>
        {/* First Product search */}
        <div className='w-full relative'>
            <div className='w-full py-2 px-3 bg-white/95 rounded-md flex justify-between items-center'>
                <input className='flex-1 border-0 outline-0' type="text" placeholder='Search and Select Product' />
                <Search className='' size={16}></Search>
            </div>
        </div>
        {/* Second Product search */}
        
        <button className='border rounded-sm w-full text-sm font-semibold py-1.5 transition-colors bg-gray-300 text-gray-500 cursor-not-allowed'>View Comparison</button>
      </div>
    </div>
  )
}

export default CompareProduct
