import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import {logo} from '@/Assets/Assets'
import { cn } from '@/lib/utils'

const Logo = ({className}:{className?: string}) => {
  return (
    <Link href={'/'} >
      <Image 

      src={logo} 
      alt={'logo'}
      className={cn('w-28', className)}
      ></Image>
    </Link>
  )
}

export default Logo
