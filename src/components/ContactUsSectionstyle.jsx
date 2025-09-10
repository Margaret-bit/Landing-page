import styled from "styled-components";

export const Contact_holder = styled.div`
  width: 100%;
  height: 50vh;
  display: flex;
  justify-content: center;
  .contact_holder{
    display: flex;
    align-items: center;
     width: 100%;
     position: relative;
     height: 100%;
     h1{
        position: absolute;
        left: 160px;
        font-size: 47px;
        width: 430px;
        color: #282828;
     }
     .circle_img_right{
       position: absolute;
       right: -3px;
       z-index: 1;
       
    }
    .circle_img_left{
        position: absolute;
        bottom: -200px;
        left: -100px;
        width: 300px;
        height: 300px;
    
        animation: rotat 20s linear infinite;
     }
     .btn{
        padding: 20px;
        width: 170px;
        background-color: #F12193;
        border: none;
        border-radius: 50px;
        color: white;
        font-size: 16px;
        letter-spacing: 2px;
        font-weight: 200;
        position: absolute;
        right: 90px;
        top: 130px;
        z-index: 2;
        
     }
     .btn:hover{
        
        cursor: pointer;
        background-color: #DA1276;

       
     }
      
  }
  @keyframes rotat {
     from{
        transform:  rotate(0deg);
     } 
     to{
          transform:  rotate(360deg);  
     }
  }
  @media screen and (max-width:480px) {
       .contact_holder{
         position: relative;
         width: 100%;
          img {
             display: none;
         }
         h1{
            position: absolute;
            left: 30px;
            font-size: 30px;
         }
         .btn{
             position: absolute;
             left: 30px;
              top: 250px
            
         }
       }   
  }

`