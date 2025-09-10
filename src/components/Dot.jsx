import React from 'react'
import styled from 'styled-components'
const Dot = () => {
  return (
    <Dot_holder>
        <div className='container'>
             <div className='dot'>
                    <span></span>
                    <span></span>
                    <span className='active'></span>
                    <span></span>
                  </div>
        </div>
    </Dot_holder>
  )
}

export default Dot

export const Dot_holder = styled.div `
.container{
    width: 100vw;
     display: flex;
     justify-content: center;
     height: 30vh;
     align-items: center;
    .dot{
        display: flex;
         gap: 6px;
         width: 20px;
        
         span{
            background-color: #EC5252;
            width: 5px;
            height: 2px;
            padding: 7px;
            border-radius: 50px;
            filter: blur(1px);
           
         }
         span.active{
            filter: blur(0);
            opacity: 4;
         }
     }
    

}
    
`