import { defineQuery } from "next-sanity";

const BANNER = defineQuery(`*[_type == "banner"] | order(publishedAt desc)`)

const CATEGORY = defineQuery(`*[_type == "category"] | order(title asc) {..., 'productCount': count(*[_type == "product" && references(^._id)])}`)

const Featured_product = defineQuery(`*[_type == "product" && isFeatured == true] | order(name asc) {
    ...,
    'category': category[]->{title, slug}
}`)

const LATEST_BLOG = defineQuery(`*[_type == 'blog' && isLatest == true] | order(name asc) {
    ..., blogcategories[]->{
    title
    }
    }`)

const BRANDS = defineQuery(`*[_type == "brand"] | order(name asc)`)

const PRODUCT_BY_SLUG_QUERY = defineQuery(
    `*[_type == "product" && slug.current == $slug] | order(name asc) [0]`
)
const BRAND_QUERY = defineQuery(`*[_type == "product" && slug.current == $slug] {
    "brandName": brand->title}`)

export {BANNER, CATEGORY, Featured_product, BRANDS, LATEST_BLOG, PRODUCT_BY_SLUG_QUERY, BRAND_QUERY}