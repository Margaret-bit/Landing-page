import React from 'react'
import styled from 'styled-components'
import { FaArrowUp } from "react-icons/fa";
import { useState, useEffect } from 'react';
const ArrowUp = () => {
    const [show, setShow] = useState(false)
    useEffect(()=>{
        const toggleArrow = ()=>{
              if(window.scrollY > 200){
                setShow(true)
            }
            else{
                setShow(false)
            }
        }
        window.addEventListener("scroll",toggleArrow)
        return ()=> window.removeEventListener("scroll",toggleArrow)
    },[])
    const ScrollUp = ()=>{
        window.scrollTo({
            top:0,
            behavior: 'smooth'
        })
    }
  return (
    
     < Arrow_holder>
     {show && (

    
        <div className='container' >

      <FaArrowUp onClick={ScrollUp}/>
        </div>
         )}
     </Arrow_holder>
  )
}

export default ArrowUp
const Arrow_holder = styled.div`
       position: relative;
      .container{
        width: 40px;
        height: 40px;
        background-color: #D852E8;
        display: flex;
        padding: 5px;
        align-items: center;
        justify-content: center;
        border-radius: 50px;
        color: white;
        font-size: 25px;
        font-weight: 100;
         position: fixed;
         bottom: 70px;
         right: 2%;
         z-index: 7;
         cursor: pointer;
      }

`