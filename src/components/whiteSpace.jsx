import styled from "styled-components";
import React from 'react'

const WhiteSpace = () => {
  return (
    <WhiteSpace_holder>
       <div className="container">
        <hr/>

        </div>   
    </WhiteSpace_holder>
  )
}

export default WhiteSpace

export const WhiteSpace_holder = styled.div `
    margin-bottom: 250px;
    
     .container{
        width: 100%;
        height: 33vh;
        background-color: white;
        position: absolute;
        
        hr{
             border: none;
             height: 1px;
             background-color: #FFC9FD;
          
        }
            
     }
     @media screen and (max-width:480px){
          .container{
           
            display: none;
            background-color: green;
          } 
     }

`