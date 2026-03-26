import styled from "styled-components"
import {Link} from "react-router-dom"

export const Homepage = styled.div`
    background: #111525;
`;

export const HomeHeading = styled.h1`
    color: #ffffff;
    padding-left: 35px;
    padding-top: 1rem;
    margin-bottom: 0;

    @media screen and (max-width: 960px){
        padding-left: 10px;
    }
`;

export const DashBoardContainer = styled.div`
    background: #111525;
    display: flex;
    felx-direction: row;
    width: 100%;
    justify-content: space-evenly;

    @media screen and (max-width: 960px){
        flex-direction: column;
    }
`;

export const ItemsAndDealsContainer = styled.div`
    background: #111525;
    display: flex;
    flex-direction: column;
    width: 60%;
    margin: 0.5rem 5px 0.5rem auto;

    @media screen and (max-width: 960px){
        width: 95%;
        margin: 0 auto 0 auto;
    }

`;

export const StatsandUsageContainer = styled.div`
    background: #111525;
    display: flex;
    flex-direction: column;
    width: 35%;
    margin: 0.5rem auto 0.5rem 5px;

    @media screen and (max-width: 960px){
        width: 95%;
        margin: 0 auto 0 auto;
    }
`;

export const TopItemsContainer = styled.div`
    background: #161c31;
    border-radius: 10px;
    margin: 5px 0 5px 0;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 650px;      

    @media screen and (max-width: 960px){
        height: 250px;
    }
`;

export const TopItemsInnerContainer = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: column;
    height: 90%;
    width: 100%;
    padding: 20px;

    @media screen and (max-width: 960px){
        height: 100%;
    }
`;

export const TopItemsHeading = styled.h3`
    color: #ffffff;
    margin-left: 10px;
    margin-top: 0;
`;

export const RecentDealsContainer = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: column;
    height: 60%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
`;

export const StatsContainer = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: column;
    height: 35%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
`;

export const CategoriesAndAPIUsage = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: row;
    height: 40%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
`;

export const RecentUpdates = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: row;
    height: 20%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
`;






