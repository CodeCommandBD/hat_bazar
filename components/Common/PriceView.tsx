import React from 'react'
import PriceFormatter from './PriceFormatter'
import { cn } from '@/lib/utils'
interface Props{
    price: number | undefined,
    discount: number | undefined,
    className?: string,
}

const PriceView = ({price, discount, className}:Props) => {
  return (
    <div>
      <PriceFormatter amount={price} className={cn('text-purple-600',className)}></PriceFormatter>

      {price && discount && <PriceFormatter amount={price + (discount * price) / 100} className={cn('line-through text-xs font-normal text-gray-500 ml-3',className)}></PriceFormatter>}
    </div>
  )
}

export default PriceView
