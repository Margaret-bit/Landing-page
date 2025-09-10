import React from 'react'
import img from '../assets/logo-pic.jpg'
import {SecondHero_holder,SecondHero_holder_wrapper } from './SecondHeroStyle'
const SecondHero = () => {
  return (
    <div>
     <SecondHero_holder>
      <SecondHero_holder_wrapper >
        <div className='container'>
           <div className='secondhero_img_left'>
          <img src="https://preview.colorlib.com/theme/appco/assets/img/shape/best-features.png" alt="" />
         </div>
         <div className='secondhero_holder_right'>
            <h1>Some of the best features <br /> Of Our App!</h1>
            <div className='features_holder'>
              <div className='feature_contents'>
                <div className='img_holder'>
                   <img src={img} alt="" />
                </div>
                <div className='content_h2_p'>
                    <h4>Easy to Costomize</h4>
                    <p>Aorem psum olorsit amet ectetur <br />
                     adipiscing elit, sed dov.</p>
                </div>
              </div>
              <div className='feature_contents'>
                <div className='img_holder'>
                   <img src={img} alt="" />
                </div>
                <div className='content_h2_p'>
                    <h4>Extreme Security</h4>
                    <p>Aorem psum olorsit amet ectetur adipiscing elit, sed dov.</p>
                </div>
              </div>
              <div className='feature_contents'>
                <div className='img_holder'>
                   <img src={img} alt="" />
                </div>
                <div className='content_h2_p'>
                    <h4>Customer Support</h4>
                    <p>Aorem psum olorsit amet ectetur <br />
                     adipiscing elit, sed dov.</p>
                </div>
              </div>
              <div className='feature_contents'>
                <div className='img_holder'>
                   <img src={img} alt="" />
                </div>
                <div className='content_h2_p'>
                    <h4>Creative Design</h4>
                    <p>Aorem psum olorsit amet ectetur <br />
                     adipiscing elit, sed dov.</p>
                </div>
              </div>
            </div>
         </div>

        </div>
      </SecondHero_holder_wrapper>

     </SecondHero_holder>


    </div>
  )
}

export default SecondHero