import { Facebook, Github, Linkedin, Youtube } from 'lucide-react'
import React from 'react'
import { Tooltip, TooltipProvider, TooltipTrigger } from '../ui/tooltip'
import { cn } from '@/lib/utils'
import Link from 'next/link'


interface Props{
  className?:string,
  iconClassName?: string,
  tooltipClassName?: string,
}

const socialLink = [
  {
    title:"youtube",
    href:"https://www.youtube.com",
    icon:<Youtube className='w-5 h-5'></Youtube>
  },
  {
    title:"Github",
    href:"https://www.github.com",
    icon:<Github className='w-5 h-5'></Github>
  },
  {
    title:"Linkedin",
    href:"https://www.Linkedin.com",
    icon:<Linkedin className='w-5 h-5'></Linkedin>
  },
  {
    title:"Facebook",
    href:"https://www.Facebook.com",
    icon:<Facebook className='w-5 h-5'></Facebook>
  },
]

const SocialMedia = ({className, iconClassName, tooltipClassName}: Props) => {
  return (
    <TooltipProvider>
      <div className={cn('flex items-center gap-3.5  text-gray-300', className)}>
        {socialLink?.map((item)=>(
          <Tooltip key={item?.title}>
            <TooltipTrigger asChild>
              <Link
              href={item?.href}
              target='_blank'
              rel='noopener noreferrer'
              className={cn('p-2 border rounded-full border-gray-300 hover:text-purple-500 hover:border-purple-500 duration-300', iconClassName)}
              >{item?.icon}</Link>
            </TooltipTrigger>
          </Tooltip>
        ))}
      </div>
      
    </TooltipProvider>
  )
}

export default SocialMedia
