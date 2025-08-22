
import LatestBlogs from '@/components/Common/LatestBlogs'
import ProductGrid from '@/components/Common/ProductGrid'
import ShopByBrands from '@/components/Common/ShopByBrands'
import Banner from '@/Page/Home/Banner'
import HomeCategory from '@/Page/Home/HomeCategory'
import { getCategories } from '@/sanity/Queries'
import React from 'react'

const Home = async () => {
const categories = await getCategories()
  
  return (
    <div className='bg-gray-200 pt-5 pb-10'>
      {/* HomeBanner */}
      <Banner></Banner>
      {/* HomeCategories */}
      <HomeCategory categories={categories}></HomeCategory>
      <div className='py-10'>
      {/* ProductsGrid */}
      <ProductGrid></ProductGrid>
      {/* ShopByBrands */}
      <ShopByBrands></ShopByBrands>
      {/* LatestBlogs  */}
      <LatestBlogs></LatestBlogs>
      </div>
    </div>
  )
}

export default Home
