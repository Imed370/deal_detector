import{
    CategoriesAndAPIUsage,
    DashBoardContainer,
    Homepage,
    ItemsAndDealsContainer,
    RecentDealsContainer,
    RecentUpdates,
    StatsandUsageContainer,
    StatsContainer,
    TopItemsContainer,
    HomeHeading
}from "./Home.elements"

const Home = () => {
    return (
        <>
            <Homepage className="page">
                <HomeHeading>Overview</HomeHeading>
                <DashBoardContainer>
                    <ItemsAndDealsContainer>
                        <TopItemsContainer>
                        </TopItemsContainer>
                        <RecentDealsContainer>
                        </RecentDealsContainer>
                    </ItemsAndDealsContainer>
                    <StatsandUsageContainer>
                        <StatsContainer>
                        </StatsContainer>
                        <CategoriesAndAPIUsage>
                        </CategoriesAndAPIUsage>
                        <RecentUpdates>
                        </RecentUpdates>
                    </StatsandUsageContainer>
                </DashBoardContainer>
                
            </Homepage>
        </>
    )
}
export default Home