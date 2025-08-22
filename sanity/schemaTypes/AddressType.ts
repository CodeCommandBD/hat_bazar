
import { HomeIcon} from "lucide-react";
import { defineField, defineType } from "sanity";

export const addressType = defineType({
    name:'address',
    title: 'Address',
    type:'document',
    icon: HomeIcon,
    fields: [
        defineField({
            name:'name',
            title:'Address Name',
            type:'string',
            description:'A friendly name for this address (e.g. Home, Work)',
            validation:(role) => role.required().min(5).max(50),
        }),
        defineField({
            name:'email',
            title:'User Email',
            type:"email"
        }),
        defineField({
            name:'address',
            title:'Street Address',
            type:'string',
            description:'The Street address including apartment/unit number',
            validation:(role) => role.required().min(5).max(100),
        }),
        defineField({
            name:'city',
            title:'City',
            type:'string',
            validation:(role) => role.required(),
        }),
        defineField({
            name:'state',
            title:'State/Province/Region',
            type:'string',
            description:'State, province, or region name (e.g. New York, Ontario, Bavaria)',
            validation:(role) => role.required(),
        }),
        defineField({
            name:'country',
            title:'Country',
            type:'string',
            description:'Full country name (e.g. United States, Canada, Germany)',
            validation:(role) => role.required(),
        }),
        defineField({
            name:'zip',
            title:'Postal Code',
            type:'string',
            description:'Postal code, ZIP code, or PIN code (format varies by country)',
            validation:(role) => role.required().custom((zip: string | undefined) => {
                if(!zip){
                    return "Postal code is required"
                }
                if(zip.length < 3 || zip.length > 10){
                    return "Postal code should be between 3-10 characters";
                }
                return true
            })
        }),
        defineField({
            name:'default',
            title:'Default Address',
            type:'boolean',
            description:'Is this the default shipping address?',
            initialValue: false,
        }),
        defineField({
            name:'createdAt',
            title:'Created At',
            type:'datetime',
            initialValue: ()=> new Date().toString(),
        }),
    ],
    preview:{
        select:{
            title:'name',
            subtitle:'address',
            city:'city',
            state:'state',
            isDefault:'default',
        },
        prepare(select){
            const {title, subtitle, city, state, isDefault} = select
            return { 
                title: `${title} ${isDefault} ? '(Default)' : ""`,
                subtitle: `${subtitle}, ${city}, ${state}`,
            }
        }
    }
})