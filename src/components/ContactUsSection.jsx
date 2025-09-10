import Button from './Button'
import {Contact_holder} from './ContactUsSectionstyle'
const ContactUsSection = () => {
  return (
   <Contact_holder>
     <div className='contact_holder'>
      <img src="https://preview.colorlib.com/theme/appco/assets/img/shape/say-shape-left.png" alt="" className='circle_img_left' />
         <h1>Say Hello To The Collaboration Hub.</h1>
          <Button text = "Contact Us" className ="btn" /> 
         <img src="https://preview.colorlib.com/theme/appco/assets/img/shape/say-shape-right.png" alt="" className='circle_img_right'  />
        
     </div>
    
   </Contact_holder>
  )
}

export default ContactUsSection