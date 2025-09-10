import React from 'react'
import img from '../assets/contact.jpg'
import img2 from '../assets/payment.jpg'
import { LuSend } from "react-icons/lu";
import {Help_Section_Third_holder,Help_Section_Third_holder_wrapper } from './Help_Section_ThirdStyle'
const Help_Section_Third = () => {
  return (
     <Help_Section_Third_holder>
      <Help_Section_Third_holder_wrapper >
         <div className='container'>
              <h1>How Can We HelpYour with Appco!</h1>
           <div className='content_holder_container '>
           <div className='content_holder hoverline'>
               <div className='top_img'>
                  <div className='img_holder hover_bg'>
                     <img src={img} alt="" />
                  </div>
               </div>
               <div className='down_h4_p'>
                  <h4>Easily Manage</h4>
                  <p>Sorem spsum dolor sit amsectetur adipisclit, seddo eiusmod tempor incididunt ut laborea.</p>
               </div>


           </div>
           <div className='content_holder  content_holder_center '>
               <div className='top_img'>
                  <div className='img_holder  ' style={{background: "#835EF8"}}>
                     <img src={img2} alt="" />
                  </div>
               </div>
               <div className='down_h4_p'>
                  <h4>Easily Manage</h4>
                  <p>Sorem spsum dolor sit amsectetur adipisclit, seddo eiusmod tempor incididunt ut laborea.</p>
               </div>


           </div>
           <div className='content_holder hoverline'>
               <div className='top_img'>
                  <div className='img_holder hover_bg'>
                     <LuSend className='send-icon'/>
                  </div>
               </div>
               <div className='down_h4_p'>
                  <h4>Easily Manage</h4>
                  <p>Sorem spsum dolor sit amsectetur adipisclit, seddo eiusmod tempor incididunt ut laborea.</p>
               </div>


           </div>
           </div>
         </div>
        


      </Help_Section_Third_holder_wrapper>
     </Help_Section_Third_holder>
  )  
}

export default Help_Section_Third