import styled from "styled-components";
import { Link } from "react-router-dom";
import { Heading3 } from "../Home.elements";
import ItemList from "../../../components/ItemList/ItemList";

const data = [
    {
        imageUrl: "https://i.ebayimg.com/images/g/WIoAAeSwlAFprzgW/s-l225.jpg",
        itemUrl: "",
        title: "Examlpe Item",
        price: "27.99€"
    },
    {
        imageUrl: "https://i.ebayimg.com/images/g/Ql8AAeSwnWRprzhj/s-l225.jpg",
        itemUrl: "",
        title: "Examlpe Item 2",
        price: "162.99€"
    },
    {
        imageUrl: "https://i.ebayimg.com/images/g/XKsAAeSw1adprzf8/s-l225.jpg",
        itemUrl: "",
        title: "Examlpe Item 3",
        price: "34.57€"
    },
    {
        imageUrl: "https://i.ebayimg.com/images/g/BCsAAeSwD7Rpry2d/s-l225.jpg",
        itemUrl: "",
        title: "Examlpe Item 4",
        price: "29.99€"
    },
    {
        imageUrl: "https://i.ebayimg.com/images/g/ygcAAeSwq0tpryon/s-l225.jpg",
        itemUrl: "",
        title: "Examlpe Item 5",
        price: "122.98€"
    }
]

export const RecentDeals = () => {
    return (
        <>
            <Container>
                <HeadingContainer>
                    <Heading3>Recent Deals</Heading3>
                    <HeadingLink className="link" to="/">View All</HeadingLink>
                </HeadingContainer>
                <ListContainer>
                    <ItemList list={data}/>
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