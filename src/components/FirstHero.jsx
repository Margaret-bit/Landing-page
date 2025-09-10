import React from 'react'
import Button from './Button'
import { IoIosPlay } from "react-icons/io";
import {FirstHero_holder,FirstHero_holder_wrapper} from './FirstHeroStyle'
const FirstHero = () => {
  return (
    <FirstHero_holder>
     <FirstHero_holder_wrapper>
        <div className='container'>
           <div className='first_hero_holder_left'>
            <p>APP LANDING PAGE</p>
            <h1>Get things done <br />with Appco </h1>
            
            <p className='p'>Dorem ipsum dolor sitamet, consectetur adipiscing <br />
             elit, sed do eiusm tempor incididunt ulabore et 
             <br /> dolore magna aliqua.</p>
             <div className='btn_holder'>
                <Button className="download_btn" text='Download'/>
                <IoIosPlay className='play_btn' />
                 
             </div>

         </div>
         <div className='first_hero_img_holder_right'>
          <img src="https://preview.colorlib.com/theme/appco/assets/img/hero/hero_right.png" alt="" />
         </div>
        </div>
     </FirstHero_holder_wrapper>
    </FirstHero_holder>
   
  )
}

export default FirstHero