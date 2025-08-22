import { sanityFetch } from "../lib/live";
import { BANNER, BRAND_QUERY, BRANDS, CATEGORY, Featured_product, LATEST_BLOG, PRODUCT_BY_SLUG_QUERY } from "./Query";

const getBanner = async () => {
  try {
    const { data } = await sanityFetch({ query: BANNER });
    return data ?? [];
  } catch (error) {
    console.error("error fetching banner data", error);
  }
};

const getCategories = async (quantity?: number) => {
  try {
    const query = quantity
      ? `*[_type == "category"] | order(title asc) [0...$quantity] {..., 'productCount': count(*[_type == "product" && references(^._id)])}`
      : CATEGORY;
    const {data} = await sanityFetch({query: query,
        params: quantity ? {quantity} : {}

    })
    return data ?? []
  } catch (error) {
    console.error("error fetching category data", error);
    return [];
  }
};

const getFeatured = async () =>{
  try {
    const { data } = await sanityFetch({ query: Featured_product });
    return data ?? [];
  } catch (error) {
    console.error("error fetching Featured Product data", error);
    return [];
  }
}

const getAllBrands = async () => {
  try {
    const {data} = await sanityFetch({query: BRANDS})
    return data  ?? []
  } catch (error) {
    console.error("error fetching Brand data", error);
    return []
  }
}

const getAllBlogs =async () => {
  try {
    const {data} = await sanityFetch({query:LATEST_BLOG})
    return data ?? []
  } catch (error) {
    console.error("error fetching blogs data", error);
    return []
  }
}
const getProductBySlug = async (slug: string) =>{
  try {
      const product = await sanityFetch({
        query: PRODUCT_BY_SLUG_QUERY,
        params:{
          slug,
        }
      })
      return product?.data || null
  } catch (error) {
    console.error("Error fetching product by ID", error)
    return null    
  }
}
const getBrand = async (slug: string) => {
  try {
    const product = await sanityFetch({
      query: BRAND_QUERY,
      params: {
        slug
      }
    })
    return product?.data || null
  } catch (error) {
    console.error("Error fetching product by ID", error)
    return null 
  }
}



export { getBanner, getCategories, getFeatured, getAllBrands, getAllBlogs, getProductBySlug, getBrand };
