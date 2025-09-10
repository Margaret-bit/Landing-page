import styled from "styled-components";

export const  DownloadSection_holder = styled.div `
    
        width: 100%;
        height: 110vh;
        display: flex;
        margin-top: 200px;
        justify-content: center;
        background:  url("https://preview.colorlib.com/theme/appco/assets/img/shape/app-shape-left.png"),linear-gradient(to right, #851BE4 20%,#F42090 80%);
         background-repeat: no-repeat;
         background-position: bottom left;
        
        
`
export const  DownloadSection_holder_wrapper = styled.div `
           .container{
          width: 85%;
        height: 100vh;
        display: flex;
        justify-content: center;
       align-items: center;
        .content_holder_left{
            display: flex;
            flex-direction: column;
            width: 50%;
            height: 100%;
            gap: 30px;
           justify-content: center;
          
            h1{
                font-size: 45px;
                font-weight: 500;
                color: white;
                width: 380px;
                line-height: 60px;
             
            }
            p{
                font-size: 20px;
                line-height: 30px;
                font-Family:  Poppins, sans-serif;
                 width: 450px;
                color: white;


            }
            .img_holder_left{
                display: flex;
                gap: 30px;
                img{
                  border-radius: 10px;
                  cursor: pointer;
                }
            }
            
        }
         .img_holder_right{
                width: 50%;
                height: 100%;
                display: flex;
                align-items: center;
                img{
                    width: 100%;
                    height: auto;
                    border-radius: 10px;
                }
            }
           
           }
       @media screen and (max-width: 480px) {
             .container{
                width: 100%;
                display: flex;
                height: 100%;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding-top: 50px ;
                background: linear-gradient(to right, #851BE4 20%,#F42090 80%);;
                .content_holder_left{
                    display: flex;
                    width: 100%;
                    flex-direction: column;
                    margin-left: 30px;
                   
                    h1{
                        font-size: 30px;
                        width: 300px;
                    }
                    p{
                        width: 340px;
                    }
                    .img_holder_left{
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        img{
                            width: 50%;
                        }
                    }
                }
                 .img_holder_right{
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                img{
                    width: 90%;
                  
                    border-radius: 10px;
                }
            }
             }  
       }  

`