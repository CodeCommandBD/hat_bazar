import { subscribe } from "diagnostics_channel";
import { Slack, Subtitles } from "lucide-react";
import { defineField, defineType } from "sanity";

export const brandType = defineType({
    name:'brand',
    title: 'Brand',
    type:'document',
    icon:Slack,
    fields:[
        defineField({
            name:'title',
            type:'string',
        }),
        defineField({
            name:'slug',
            type:'slug',
            options:{
                source: 'title',
            }
        }),
        defineField({
            name:'description',
            type:'text',
        
        }),
        defineField({
            name:'image',
            title:'Brand Image',
            type:'image',
            options: {
                hotspot:true,
            }
        }),
    ],
    preview:{
        select:{
            title:'title',
            Subtitles:'description',
            media:'image',
        }
    }
})