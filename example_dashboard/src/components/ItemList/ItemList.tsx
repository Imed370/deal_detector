import styled from "styled-components";

type ListItemData = {
    imageUrl: string,
    itemUrl: string,
    title: string,
    price: string
};

type Props = {
    list: ListItemData[];
};

const ItemList = ({ list }: Props) => {
    return (
        <List>
            {list.map((item) => (
                <ListItem key={item.itemUrl}>
                    <ImageContainer>
                        <ListImage src={item.imageUrl} alt="Missing image" />
                    </ImageContainer>
                    <p>{item.title}</p>
                    <span>{item.price}</span>
                    <a href={item.itemUrl} className="link">View</a>
                </ListItem>
            ))}
        </List>
    );
};

const List = styled.ul`
    list-style: none;
    height: 90%;
`;

const ListItem = styled.li`
    height: 20%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    border: 1px solid #000000;
    border-radius: 10px;
    color: #939393;
    margin: 7px 0 7px 0;
    padding-right: 20px;
    font-weight: bold;
    
    @media screen and (max-width: 960px){
        font-size: 12px;
    }
`;

const ListImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    border-radius: 10px;
`;

const ImageContainer = styled.div`
    width: 20%;
    height: 100%;
    flex-shrink: 0;
    overflow: hidden;
`;

export default ItemList;