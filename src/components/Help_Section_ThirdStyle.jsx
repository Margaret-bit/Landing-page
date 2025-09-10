import styled from "styled-components";

export const Help_Section_Third_holder = styled.div `
    
   width: 100%;
   height: 100%;
   display: flex;
   justify-content: center;
   background-color: #F4FEFF;
`

export const Help_Section_Third_holder_wrapper = styled.div `
     .container{
     width: 85vw;
   height: 100%;
   display: flex;
   justify-content: center;
   flex-direction: column;
   align-items: center;
   margin-top: 50px;
   h1{
      color: #2B044D;
      font-size: 60px;
      font-weight: 500;
      width: 700px;
      text-align: center;
   }
   .content_holder_container {
     display:flex;
     width: 100vw;
     justify-content: center;
     align-items: center;
     gap: 30px;
     .content_holder_center{
      border: 1px solid #835EF9;
       
     }
      .content_holder{
      width: 27%;
      height: 80vh;
      display: flex;
       flex-direction: column;
       gap: 30px;
       background-color: white;
        margin: 150px 0 150px 0;
       
       .top_img{
         width: 100%;
         height: 50%;
         background: url("https://preview.colorlib.com/theme/appco/assets/img/shape/dot-bg.png.webp");
         display: flex;
         background-repeat: no-repeat;
         background-position: 60%;
         justify-content: center;
         align-items: center;
          background-color: white;
           
         .img_holder{
            width: 100px;
            height: 100px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #E88CEA;
            margin-top: 60px;
            .send-icon{
               color: white;
               font-size: 40px;
               background-color: #E88CEA;
            }
            .send-icon:hover{
               background-color: #835EF9;
            }
            img {
               width: 40px;
               height: 50px;
               color: white;
            }
            
         }.hover_bg:hover{
            background-color: #835EF8;
           

         }
       }
       .down_h4_p{
         width: 100%;
         height: 50%;
         background-color: red;
         display: flex;
         flex-direction: column;
         align-items: center;
         gap: 40px;
          background-color: white;
         h4{
            font-size: 30px;
            font-weight: 100;
            color: #2B044D;
             background-color: white;
            
         }
         h4:hover{
               color: #835EF9;
               cursor: pointer;
             }
         p{
              line-height: 30px;
            color: #707b8e;
             font-Family:  Poppins, sans-serif;
             width: 250px;
             text-align: center;
              background-color: white;
         }
       }
   }
   .hoverline:hover{
      border: 1px solid #835EF9;
   }
   }
     } 
  
  @media screen and (max-width: 480px) {
     .container{
      width: 100%;
      display: flex;
      height: 100%;
      flex-direction: column;
     
      h1{
           font-size: 30px;
           width: 350px;
      }
      .content_holder_container{
         display: flex;
         flex-direction: column;
         width: 100%;
         gap: 2px;
         .content_holder{
            width: 100%;
            margin: 4%;
         }
      }
     }
  }
`