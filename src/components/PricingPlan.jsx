import React from 'react'
import Button from './Button'
import {PricingPlan_holder, PricingPlan_holder_wrapper} from './PricingPlanStyle'
const PricingPlan = () => {
  return (
   <PricingPlan_holder>
   <PricingPlan_holder_wrapper>
    <div className='container'>
          <h1>Choose Your Very Best Pricing Plan.</h1>
       <div className='content_holder'>
        
           <div className='price-card'>
              <h3>2 Years</h3>
              <p><span>$05</span>/ month</p>
              <hr />
              <h4>Increase traffic 50%
                E-mail support
                10 Free Optimization
                24/7 support</h4>
                <Button className="btn" text = "GET STARTED"/>
           </div>
           <div className='price-card'>
              <h3>2 Years</h3>
              <p><span>$05</span>/ month</p>
              <hr />
              <h4>Increase traffic 50%
                E-mail support
                10 Free Optimization
                24/7 support</h4>
                <Button className="btn" text = "GET STARTED"/>
           </div>
           <div className='price-card'>
              <h3>2 Years</h3>
              <p><span>$05</span>/ month</p>
              <hr />
              <h4>Increase traffic 50%
                E-mail support
                10 Free Optimization
                24/7 support</h4>
                <Button className="btn" text = "GET STARTED"/>
           </div>
        </div>
      
    </div>
       
   </PricingPlan_holder_wrapper>

    </PricingPlan_holder>
  )
}

export default PricingPlan 