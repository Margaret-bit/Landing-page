import styled from "styled-components";


export const FirstHero_holder = styled.div`
    width: 100%;
    max-width:1200px;
    height: 100%;
    justify-content: center;
    display: flex;
    background-color: #F4FEFF;
   padding-top: 300px;
   margin:0 auto;
   overflow-x:hidden;
   background:red;
   
    `

export const FirstHero_holder_wrapper = styled.div`
      .container{
        width: 100%;
        height: 100%;
        justify-content: space-between;
        display: flex;
        align-items: center;
        background:blue;
        margin-bottom:150px;
        margin-top:0;
        
    .first_hero_holder_left{
        width: 50%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 30px;
        h1{
            font-size: 65px;
            font-weight: 550;
            font-style: normal;
            color: #2B044D;

        }
        p{
            font-Family:  Poppins, sans-serif;
        }
        .p{
            line-height: 30px;
            color: #707b8e;
             font-Family:  Poppins, sans-serif;
        }
        .btn_holder{
            display: flex;
            align-items: center;
            
            gap: 20px;
            .download_btn{
                padding: 20px 50px 20px 50px;
                border: none;
                background-color: #F9218D;
                border-radius: 50px;
                color: white;
                letter-spacing: 1px;
                font-size: 17px;
                cursor: pointer;

            }
            .play_btn{
             padding: 16px;
             background-color: #D852E8;
             border-radius: 50px;
             color: white;
             font-size: 30px;
            }

        }
        
    }
    .first_hero_img_holder_right{
        width: 40%;
        height: 100%;
        display: flex;
        flex-direction: column;
        img{
            width: 500px;
            height: 110vh;
        }

    }
    }
    @media screen and (max-width: 480px) {
        .container{
            width: 100%;
            height: 40vh ;
           .first_hero_holder_left{
            display: flex;
            height: 70vh;
            flex-direction: column;
             width: 100%;
             .p{
                width: 350px;
                 
             }
            h1{
                font-size: 30px;
            }
         }   
       .first_hero_img_holder_right{
        display: none;
       }
        }   
    }
    `