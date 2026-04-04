import { createGlobalStyle }from "styled-components";

const GlobalStyle = createGlobalStyle`
    *{
        box-sizing: border-box;
        padding: 0;
        font-family: sans-serif;
    }
    
    body{
        background: #111525;
    }

    .navbar{
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
    }

    .link{
        color: #ffffff;
        cursor: pointer;
        text-decoration: none;

        &:hover {
            color: #5d5d5d;
        }
    }

    .page{
        margin-top: 80px;
    }

    @media screen and (max-width: 960px){
        .page{
            margin-top: 60px;
        }
    }
`;
export default GlobalStyle;