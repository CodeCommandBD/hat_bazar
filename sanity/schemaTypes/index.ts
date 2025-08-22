import { type SchemaTypeDefinition } from 'sanity'
import { bannerType } from './BannerType'
import { addressType } from './AddressType'
import { blogCategoryType } from './BlogCategoryType'
import { productType } from './ProductType'
import { categoryType } from './CategoryType'
import { brandType } from './BrandType'
import { orderType } from './OrderType'
import { blogType } from './BlogType'
import { authorType } from './AthorType'
import { blockContentType } from './BlockContentType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    productType,
    categoryType,
    brandType,
    addressType,
    orderType,
    bannerType,
    blogType,
    blogCategoryType,
    authorType,
    blockContentType,
   ],
}
