import { cn } from '@/lib/utils'
import React from 'react'
interface Props{
    amount: number | undefined,
    className?: string
}

const PriceFormatter = ({amount, className}:Props) => {
    const formattedPrice = new Number(amount).toLocaleString('en-BD',{
        currency: 'BDT',
        style:'currency',
        minimumFractionDigits: 1,
    })
  return (
    <span className={cn('text-sm font-semibold', className)}>
      {formattedPrice}
    </span>
  )
}

export default PriceFormatter
