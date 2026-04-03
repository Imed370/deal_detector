import styled from "styled-components"
import { Link } from "react-router-dom";

export const Homepage = styled.div`
    background: #111525;
`;

export const DashBoardContainer = styled.div`
    display: flex;
    felx-direction: row;
    width: 100%;
    justify-content: space-evenly;

    @media screen and (max-width: 960px){
        flex-direction: column;
    }
`;

export const OffersAndDealsContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 40%;
    height: 800px;         
    margin: 0.5rem 5px 0.5rem auto;

    @media screen and (max-width: 960px){
        height: 600px;
        width: 95%;
        margin: 0 auto 0 auto;
    }

`;

export const TimerCategoriesUpdateContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 35%;
    height: 800px;  
    margin: 0.5rem 5px 0.5rem 5px;

    @media screen and (max-width: 960px){
        height: 600px;
        width: 95%;
        margin: 0 auto 0 auto;
    }
`;

export const StatsProfilesContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 20%;
    height: 800px; 
    margin: 0.5rem auto 0.5rem 5px;

    @media screen and (max-width: 960px){
        height: 600px; 
        width: 95%;
        margin: 0 auto 0 auto;
    }
`;

export const OffersChartContainer = styled.div`
    background: #161c31;
    border-radius: 10px;
    margin: 5px 0 5px 0;
    padding: 20px;
    display: flex;
    flex-direction: column;
    height: 40%;  
`;

export const Heading3 = styled.h3`
    color: #ffffff;
    margin: 0 0 10px 10px;
`;

export const RecentDealsContainer = styled.div`
    background: #161c31;
    padding: 20px;
    display: flex;
    flex-direction: column;
    height: 60%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
`;

export const ApiMonthlyContainer = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: column;
    height: 40%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center
`;

export const CategoriesAndAPIUsage = styled.div`
    display: flex;
    flex-direction: row;
    height: 50%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
`;

export const ApiChartsContainer = styled.div`
    width: 40%;
    height: 100%;
    background: #161c31;
    margin-left: 5px;
    border-radius: 10px;
`;

export const TopCategoriesContainer = styled.div`
    width: 100%;
    height: 100%;
    background: #161c31;
    margin: 5px 0 5px 0;
    border-radius: 10px;
    padding: 30px;
`;

export const RecentUpdates = styled.div`
    background: #161c31;
    display: flex;
    flex-direction: column;
    height: 30%;
    border-radius: 10px;
    margin: 5px 0 5px 0;
    padding: 20px;
`;

export const UpdatesContainer = styled.div`
    height: 80%;
    width: 100%;
    color: #939393;
    padding: 20px;
`;

export const UptimeAndFetchTime = styled.div`
    display: flex;
    flex-direction: row;
    height: 20%;
    margin: 5px 0 5px 0;
`;

export const Uptime = styled.div`
    background: linear-gradient(135deg, #20d7d2 0%, #39c6f0 45%, #6d7df7 100%);
    height: 100%;
    width: 50%;
    margin: 0 5px 0 0;
    border-radius: 10px;
`;

export const FetchTime = styled.div`
    background: linear-gradient(135deg, #d86adf 0%, #a66cf5 45%, #6f86f7 100%);
    height: 100%;
    width: 50%;
    margin: 0 0 0 5px;
    border-radius: 10px;
`;

export const TimerHeading = styled.h3`
    color: #ffffff;
    margin-left: 1rem;
`;

export const TimerValue =  styled.h1`
    color: #ffffff;
    margin-left: 1rem;
    
    @media screen and (max-width: 960px){
        font-size: 1.5rem;
    }

`;

export const FavoritesAndNotifications = styled.div`
    height: 20%;
    margin: 5px 0 5px 0;
    display: flex;
    flex-direction: column;
`;

export const ApiDailyContainer = styled.div`
    background: #161c31;
    margin: 7px 0 5px 0;
    height: 40%;
    border-radius: 10px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const FavoritesContainer = styled.div`
    height: 100%;
    width: 100%;
    margin: 5px 0 0 0;
    padding: 20px;
    background: #161c31;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const AcitiveSearchProfiles = styled.div`
    height: 100%;
    width: 100%;
    margin: 0;
    padding: 20px;
    background: #161c31;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const MenuLogo = styled.img`
    height: 100%;
    margin-left: 10px;
`;

export const LinkWrapper = styled(Link)`
    font-weight: bold;
    height: 47%;
    margin-bottom: 5px;
`;






