import styled from "styled-components";
import { Link } from "react-router-dom";
import { Heading3 } from "../Home.elements";
import ItemList from "../../../components/ItemList/ItemList";

type ListItemData = {
    imageUrl: string,
    itemUrl: string,
    title: string,
    price: string
};

type Props = {
    list: ListItemData[];
};

export const RecentDeals = ({list}: Props) => {

    return (
        <>
            <Container>
                <HeadingContainer>
                    <Heading3>Recent Deals</Heading3>
                    <HeadingLink className="link" to="/">View All</HeadingLink>
                </HeadingContainer>
                <ListContainer>
                    <ItemList list={list}/>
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