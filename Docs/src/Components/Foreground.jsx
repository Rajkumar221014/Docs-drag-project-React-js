import React, { useRef, useState } from 'react'
import Card from './Card'

const Foreground = () => {
    const ref=useRef(null);
    const data=[
        {desc:"Lorem ipsum dolor sit, amet consectetur adipisicing Lorem ipsum dolor sit amet.",filesize:".9mb", close:true,tag:{isOpen:true,tagtitle:"Download Now",tagColor:"green"} },
        {desc:"Lorem ipsum dolor sit, amet consectetur adipisicing Lorem ipsum dolor sit amet.",filesize:".9mb", close:true,tag:{isOpen:true,tagtitle:"Download Now",tagColor:"blue"} },
        {desc:"Lorem ipsum dolor sit, amet consectetur adipisicing Lorem ipsum dolor sit amet.",filesize:".9mb", close:true,tag:{isOpen:false,tagtitle:"Download Now",tagColor:"green"} },

    ];
    
  return (
    <div ref={ref} className=' fixed z-[3] top-0 left-0 w-full h-full flex  gap-5 p-7 flex-wrap'>
       {data.map((item,index)=>(
        <Card data={item} reference={ref}/>
       ))}
       
    </div>
  )
}

export default Foreground
