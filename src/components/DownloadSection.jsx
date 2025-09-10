import React from 'react'
import {DownloadSection_holder, DownloadSection_holder_wrapper } from './DownloadSectionStyle'
const DownloadSection = () => {
  return (
    <DownloadSection_holder>

     < DownloadSection_holder_wrapper >
         <div className='container'>
             <div className='content_holder_left'>
            <h1>Our App Available For Any Device Download now</h1>
            <p>Duis aute irure dolor in reprehenderit in
                voluptate velit esse cillum dolore fug.</p>
            <div className='img_holder_left'>
                <img src="https://preview.colorlib.com/theme/appco/assets/img/shape/app_btn1.png.webp" alt="" />
                <img src="https://preview.colorlib.com/theme/appco/assets/img/shape/app_btn2.png.webp" alt="" />
            </div>
         </div>     
          <div className='img_holder_right'>
             <img src="https://preview.colorlib.com/theme/appco/assets/img/shape/available-app.png" alt="" />
            </div>     
      
         </div>
         
     </DownloadSection_holder_wrapper>

    </DownloadSection_holder>
  )
}

export default DownloadSection