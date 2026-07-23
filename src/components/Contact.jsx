import React from 'react'
import mail from '../assets/mail.png';
import linkedin from '../assets/linkedin.png';


const Contact = () => {
  return (
    <section className='w-full text-black py-2'  id='contact'    >
       <div className='flex flex-col items-center py-5 '>
                 <h1 className="relative inline-block text-3xl font-bold group cursor-pointer">
  Contact
  <span className="absolute left-1/2 bottom-0 h-[3px] w-0 bg-[#022950] 
  transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
</h1>
           < p className='pb-5 py-3'>Get in touch...</p>
           <div className='border-2 border-gray-200  rounded-3xl p-[20px] bg-gray-200'>
            <div className='flex  '> 
            
            <img src={mail} className='h-[75px] w-[75px] animate-bounce'/> 
            <a href="https://mail.google.com/mail/?view=cm&to=kumuthapriya.d@gmail.com"
  target="blank"
  rel="noopener noreferrer">
              <p className='pt-[20px] px-3 font-bold '>
               kumuthapriya.d@gmail.com</p>
            </a>
            </div>
             <div className='flex px-2 py-2'>
              <img src={linkedin} className='h-[60px] w-[60px] rounded-[55px] animate-bounce   '/> 
               <a href="https://www.linkedin.com/in/kumuthapriya438/" target='blank'>
              <p className=' pt-[16px] px-6 font-bold '>
               Linkedin</p></a>
              
             </div>
             

           </div>
           
           
       </div>
    </section>
  )
}

export default Contact
