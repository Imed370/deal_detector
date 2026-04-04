import styled from "styled-components";
import { Link } from "react-router-dom";
import { Heading3 } from "../Home.elements";
import ItemList from "../../../components/ItemList/ItemList";
import { useRecentDeals } from "../../../utils/queries";


export const RecentDeals = () => {

    const { data, isLoading, error } = useRecentDeals();

    if(isLoading) return <Container>Loading...</Container>
    if(error) return <Container>Error While Loading Data...</Container>

    return (
        <>
            <Container>
                <HeadingContainer>
                    <Heading3>Recent Deals</Heading3>
                    <HeadingLink className="link" to="/">View All</HeadingLink>
                </HeadingContainer>
                <ListContainer>
                    <ItemList list={data["recent_deals"]}/>
                </ListContainer>
            </Container>
        </>
    )

};

const Container = styled.div`
    display: flex;
    flex-direction: column;
    height: 100%;
`;

const HeadingContainer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: end;
    justify-content: space-between;
    height: 10%;
`;

const HeadingLink = styled(Link)`
    display: flex;
    flex-direction: row;
    justify-content: space-betweeen;
    margin-bottom: 10px;
    font-weight: bold;
`;

const ListContainer = styled.div`
    height: 90%
`;

export default RecentDeals;