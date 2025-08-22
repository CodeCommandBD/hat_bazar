import {ShoppingBasket} from "lucide-react";
import { defineField, defineType } from "sanity";

export const productType = defineType({
    name:'product',
    title:'Products',
    type:'document',
    icon:ShoppingBasket,
    fields:[
        defineField({
            name:'name',
            title:'Product Name',
            type:'string',
            validation: (rule) => rule.required(),
        }),

        defineField({
            name:'slug',
            title:'Slug',
            type:'slug',
            options: {
                source: 'name',
                maxLength: 96,
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name:'images',
            title:'Product Images',
            type:'array',
            of:[{type:'image', options: {hotspot: true}}]
        }),
        defineField({
            name:'description',
            title:'Description',
            type:'string',
            
        }),
        defineField({
            name:'price',
            title:'Price',
            type:'number',
            validation:(rule) => rule.required().min(0)
        }),
        defineField({
            name:'discount',
            title:'Discount',
            type:'number',
            validation:(rule) => rule.required().min(0)
        }),
        defineField({
            name:'category',
            title:'Category',
            type:'array',
            of: [{type:'reference', to: {type: 'category'}}]            
        }),
        defineField({
            name:'stock',
            title:'Stock',
            type:'number',
            validation: (rule) => rule.min(0)            
        }),
        defineField({
            name:'brand',
            title:'Brand',
            type:'reference',
            to: {type: 'brand'}           
        }),
        defineField({
            name:'status',
            title:'Product Status',
            type:'string',
            options: {
                list: [
                    {title:'New', value:'new'},
                    {title:'Hot', value:'hot'},
                    {title:'Sale', value:'sale'},
                ]
            }           
        }),
        defineField({
            name:'variant',
            title:'Product Type',
            type:'string',
            options: {
                list: [
                    {title:'Gadget', value:'gadget'},
                    {title:'Appliances', value:'appliances'},
                    {title:'Refrigerators', value:'refrigerators'},
                    {title:'Others', value:'others'},
                ]
            }           
        }),
        defineField({
            name:'isFeatured',
            title:'Featured Product',
            type:'boolean',
            initialValue: false,           
        }),
    ],
    preview:{
        select:{
            title:'name',
            media:'images',
            subtitle:'price',
            isFeatured:'isFeatured'
        },
        prepare(selection){
            const {title, subtitle, media, isFeatured} = selection;
            const image = media && media[0];
            return {
                title: title,
                subtitle: `${isFeatured ? "(Featured)" : '' } ${subtitle}`,
                media: image,
            }
        }
    }
})