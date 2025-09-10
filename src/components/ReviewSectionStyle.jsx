import styled from "styled-components";


export const ReviewSection_holder = styled.div `
    
    width: 100%;
    height: 100vh;
    display: flex;
    margin-top: 450px;
    justify-content: center;
    background:  white;
   
    .ReviewSection_conatiner{
        width: 80%;
        height: 100%;
        background-color: inherit;
        display: flex;
        flex-direction: column;
        align-items: center;
        h1{
            font-size: 50px;
            background-color: inherit;
            margin-bottom: 100px;
            color: #2B044D;
            width: 600px;
            text-align: center;
            font-weight: 600;
        }
        .review_holder{
            display: flex;
            overflow-x: scroll;
             width: 100%;
            height: 100%;
            background-color: inherit;
            gap: 15px;
           
            .card{
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 30px;
                width: 100%;
                height: 70vh;
                 filter: blur(1px);
                 opacity: 0.6;
                background-color: inherit;
                box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;
              
                 .img_holder{
                     width: 300px;
                     height: max-content;
                     display: flex;
                     padding-left: 60px;
                     justify-self: flex-start;
                     background-color: inherit;
                     img{
                    width: 70px;
                    height: 70px;
                    border-radius: 50px;
                    margin-left:17px;
                   
                    
                }
                 }
               
                p{
                    width: 200px;
                    font-size: 17px ;
                    line-height: 30px;
                    background-color: inherit;
                     text-align: start;
                     color: #707b8e;
                     background-color: inherit;
                   span{
                    color: #8F1BDC;
                    margin-bottom: 20px;
                    background-color: inherit;
                   }
                }
            }
            .card.active{
                 filter: blur(0);
                    opacity: 1;
            }
             

        }
        .review_holder::-webkit-scrollbar{
                display: none;
            }
    }
    
    @media screen and (max-width: 480px) {
        .ReviewSection_conatiner{
            width: 100%;
            display: flex;
            height: 80vh;
            flex-direction: column;
            
            h1{
                font-size: 30px;
                width: 350px;
            }
            .review_holder{
                width: 100%;
                .card{
                width: 100%;
                }
            }
        } 
    }
`
