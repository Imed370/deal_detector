import { createGlobalStyle }from "styled-components";

const GlobalStyle = createGlobalStyle`
    *{
        box-sizing: border-box;
        padding: 0;
        font-family: "Source Sans Pro", sans-serif;
    }
    
    body{
        background: #270079;
    }

    .navbar{
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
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
`;
export default GlobalStyle;