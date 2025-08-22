import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

interface ContactItemData{
    title: string,
    subtitle: string,
    icon: React.ReactNode
}
const data: ContactItemData[] = [
    {
        title:"Visit Us",
        subtitle:"Dhaka, BD",
        icon: (
            <MapPin className='h-6 w-6 text-gray-300 group-hover:text-purple-400 duration-300'></MapPin>
        )
    },
    {
        title:"Call Us",
        subtitle:"+1452468546",
        icon: (
            <Phone className='h-6 w-6 text-gray-300 group-hover:text-purple-400 duration-300'></Phone>
        )
    },
    {
        title:"Work Our",
        subtitle:"Mon - Sat: 10:00 AM - 7:00 PM",
        icon: (
            <Clock className='h-6 w-6 text-gray-300 group-hover:text-purple-400 duration-300'></Clock>
        )
    },
    {
        title:"Email Us",
        subtitle:"monto00@gmail.com",
        icon: (
            <Mail className='h-6 w-6 text-gray-300 group-hover:text-purple-400 duration-300'></Mail>
        )
    },
]

const FooterTop = () => {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-8 border-b'>
      {data.map((item, i)=>(
        <div key={item?.title} className='flex items-center justify-center gap-3 group hover:bg-gray-900 p-4 transition-colors duration-300'>
            {item?.icon}
            <div className=''>
                <h3 className='font-semibold text-gray-100 duration-300' >{item?.title}</h3>
                <p className='text-gray-300 text-sm mt-1  transition-colors duration-300'>{item?.subtitle}</p>
            </div>
        </div>
      ))}
    </div>
  )
}

export default FooterTop
