import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { RiCloseFill } from "react-icons/ri";
import {motion} from "framer-motion"

const Card = ({data,reference}) => {
  return (
     <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} dragElastic={.1} dragTransition={{bounceStiffness:600,bounceDamping:5}} className=' relative w-60 h-72 rounded-[45px] bg-zinc-400/30 text-white px-8 py-10 overflow-hidden flex-shrink-0'>
        <FaRegFileAlt/>
        <p className='text-sm mt-5 font-semibold leading-tight'>{data.desc}</p>
        <div className=' footer w-full  absolute  bottom-0 left-0'>
            <div className='flex items-center justify-between mb-3 px-8 py-5'>
                <h5>{data.filesize}</h5>
                <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
                    {data.close?<RiCloseFill/>:<LuDownload size=".8em" color='fff' />}
                  
                </span>
                 
            </div>
            {
                data.tag.isOpen && (
                     <div className={`tag w-full py-4 ${data.tag.tagColor === "blue"? "bg-blue-600":"bg-green-600"} flex items-center justify-center`}>
                <h3 className='text-sm font-semibold'>{data.tag.tagtitle}</h3>
            </div>
                )
            }
            
        </div>
     </motion.div>
  )
}

export default Card
