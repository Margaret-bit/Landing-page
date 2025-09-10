import styled from "styled-components";

export const Fourth_hero_holder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: end;
  background: white;
`;

export const Fourth_hero_holder_wrapper = styled.div`
  .container {
    width: 90vw;
    height: 100vh;
    display: flex;
    background: white;
    margin: 150px 0;
    align-items: center;
    justify-content: center;


    .Fourth_hero_contents_left {
      width: 35%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 30px;
      background: white;

      h4 {
        font-weight: 600;
        font-size: 35px;
        line-height: 50px;
        width: 220px;
        color: #2b044d;
      }

      p {
        line-height: 30px;
        width: 360px;
        font-family: Poppins, sans-serif;
        color: #707b8e;
      }
    }

  
    .Fourth_hero_contents_right {
      width: 65%;
      height: 100%;
      display: flex;
      align-items: center;
      gap: 20px;
      overflow-x: auto;
      overflow-y: hidden;
      background: white;

      img {
        width: 220px;
        height: 70vh;
      }

      &::-webkit-scrollbar {
        display: none;
      }
    }
  }

 
  @media screen and (max-width: 480px) {
    .container {
      flex-direction: column;
      align-items: center;
      height: 80%;
      gap: 60px;
      width: 100%;
   
      .Fourth_hero_contents_left {
        width: 100%;
         margin-left: 30px;
          height: 50vh;
       }

      .Fourth_hero_contents_right {
        width: 100%;
        height: 100vh;
        img {
          width: 100%;
          height: 100vh;
        
        }
      }
    }
  }

  @media screen and (min-width: 600px) and (max-width: 900px) {
    .container {
      flex-direction: column;
      align-items: center;
      gap: 60px;
      width: 100%;
      .Fourth_hero_contents_left {
        width: 100%;
        align-items: flex-start;
      }

      .Fourth_hero_contents_right {
        width: 100%;

        img {
          width: 50%;
        }
      }
    }
  }
`;
