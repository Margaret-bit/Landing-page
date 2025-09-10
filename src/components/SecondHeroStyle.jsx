import styled from "styled-components";

export const SecondHero_holder = styled.div `
     width: 100%;
     height: 100%;
     display: flex;
     justify-content: center;
     background-color: white;
    
     `
export const SecondHero_holder_wrapper = styled.div `
     .container{
      width: 95vw;
     height: 100vh;
     display: flex;
     background-color: white;
      gap: 30px;
     
     .secondhero_img_left{
        width: 35%;
        height: 90%;
        background-color: white;
        img{
        width: 100%;
        height: 80%;
        background-color: white; 
        }
     }
     .secondhero_holder_right{
        display: flex;
        flex-direction: column;
        width: 70%;
        height: 60%;
        gap: 50px;
        background: #ffffff;
        margin-top: 100px;
        h1{
            font-size: 50px;
            font-weight: 600;
             background: #ffffff;
             color: #2B044D;
        }
        .features_holder{
            display: flex;
            flex-wrap:wrap;
              width: 90%;
              align-items: center;
              background: #ffffff;
                 height: 100%;
            .feature_contents{
             display: flex;
             width: 50%;
             height: 20vh;
              gap: 20px;
              margin-bottom: 30px;
             background: #ffffff;
             .img_holder{
                background: #ffffff;
                 img{
                width: 70px;
                height: 70px;
                border-radius: 50px;
                background: #ffffff;

             }
             }
            
             .content_h2_p{
                line-height: 30px;
                background: #ffffff;
                font-weight: 100;
                font-size: 16px;
                 font-Family:  Poppins, sans-serif;
                 h4 {
                    font-weight: 200;
                    font-size: 24px;
                    color: #2B044D;
                    background: #ffffff;
                 }
                 p{
                        line-height: 30px;
                        color: #707b8e;
                        background: #ffffff;
                    }
             }
        }
     }
        }
        

     }
    
   @media screen and (max-width: 480px) {
       .container{
         width: 100%;
         display: flex;
         margin-top: 0%;
         height: 100%;
        flex-direction: column;
         .secondhero_img_left{
            display: none;
         }
         .secondhero_holder_right{
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;
          
            .features_holder{
               display: flex;
               flex-direction: column;
               .feature_contents{
                display: flex;
                width: 100%;
             
               }
            }
            h1{
               font-size: 30px;
            }
         }
       }
   }

`