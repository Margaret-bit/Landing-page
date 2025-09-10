import styled from "styled-components";

export const PricingPlan_holder = styled.div `
     width: 100%;
     height: 100%;
     display: flex;
     justify-content: center;
        background: 
  linear-gradient(rgba(201, 72, 141, 4.7), rgba(97, 4, 202, 0.9)), 
  url("https://preview.colorlib.com/theme/appco/assets/img/gallery/best_pricingbg.jpg.webp");
   background-size: cover;
   background-position: center;

`
  export  const PricingPlan_holder_wrapper = styled.div `
    .container{
      width: 100vw;
     height: 80vh;
     display: flex;
     align-items: center;
     justify-content: center;
     flex-direction: column;
    gap: 50px;
    h1{
        margin-top: 400px;
        margin-bottom: 40px;
        font-size: 50px;
        font-weight: 500;
        background-color: inherit;
        width: 600px;
        text-align: center;
        color: white;
        
    }
    .content_holder{
           display: flex;
            justify-content: center;
            align-items: center;
            width: 100% ;
            height: 100%;
            background-color: inherit;
            gap: 25px;
  
            .price-card{
                display: flex;
                flex-direction: column;
                align-items: center;
                width: 28%;
                height: 80vh;
                background-color: white;
                gap: 30px;
                box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;
                 padding-top: 50px;
                 border-radius: 5px;
                h3{
                   font-size: 30px;
                    font-weight: 100;
                    color: #57667E;
                      background-color: white;
                   font-Family:  Poppins, sans-serif;

                }
                p{
                    color: #6A56A6;
                    font-size: 20px;
                    span{
                        font-size: 50px;
                          background-color: inherit;
                          margin-right: 16px;
                    }
                      background-color: inherit;
                }
                h4{
                     line-height: 35px;
                    color: #707b8e;
                     font-Family:  Poppins, sans-serif;
                    width: 150px;
                     background-color: white;
                     font: 16px;
                     font-weight: 100;
                     text-align: center;
                }
               .btn{
                padding: 23px 43px 23px 43px;
                border: none;
                background-color: #6E1EED;
                border-radius: 5px;
                color: white;
                font-size: 16px;
               } 
               .btn:hover{
                background-color: #FF374B;
                 cursor: pointer;
               }
            }
    }

    }
    
     @media screen and (max-width: 480px) {
        .container{
          width: 100%;
          display: flex;
          flex-direction: column;
          padding-bottom: 20%;
          height: 170vh;
       
          h1{
            font-size: 30px;
            margin-bottom: 100px;
            width: 350px;
          }
          .content_holder{
            display: flex;
            flex-direction: column;
            height: 100%;
             width: 100%;
             .price-card{
               width: 100%;
               
             }
          }
        }
     }

`