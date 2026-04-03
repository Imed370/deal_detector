import TopItemsBarChart from "./charts/TopItemsBarChart"
import RecentDeals from "./charts/RecentDeals"
import ApiUsagePieChart from "./charts/APIUsagePieChart"
import OffersLineChart from "./charts/OffersLineChart"
import Navbar from "../../components/NavBar/Navbar"
import { useMetrics } from "../../utils/queries"
import{
    DashBoardContainer,
    Homepage,
    OffersAndDealsContainer,
    RecentDealsContainer,
    TimerCategoriesUpdateContainer,
    ApiMonthlyContainer,
    OffersChartContainer,
    StatsProfilesContainer,
    RecentUpdates,
    Uptime,
    FavoritesAndNotifications,
    FetchTime,
    UptimeAndFetchTime,
    TimerValue,
    Heading3,
    TimerHeading,
    UpdatesContainer,
    TopCategoriesContainer,
    ApiDailyContainer,
    AcitiveSearchProfiles,
    FavoritesContainer,
    MenuLogo,
    LinkWrapper

}from "./Home.elements"

const Home = () => {

    const { data: metrics } = useMetrics();

    return (
        <>
            <Navbar />
            <Homepage className="page">
                <DashBoardContainer>
                    <OffersAndDealsContainer>
                        <RecentDealsContainer>
                            <RecentDeals />
                        </RecentDealsContainer>
                        <OffersChartContainer>
                            <Heading3>New Offers This Week</Heading3>
                            <OffersLineChart />
                        </OffersChartContainer>
                    </OffersAndDealsContainer>
                    <TimerCategoriesUpdateContainer>
                        <UptimeAndFetchTime>
                            <Uptime>
                                <TimerHeading>Uptime</TimerHeading>
                                <TimerValue>{metrics?.started_at}</TimerValue>
                            </Uptime>
                            <FetchTime>
                                <TimerHeading>Last Fetch</TimerHeading>
                                <TimerValue>{metrics?.fetched_at}</TimerValue>
                            </FetchTime>
                        </UptimeAndFetchTime>
                        <TopCategoriesContainer>
                            <Heading3>Top Categories</Heading3>
                            <TopItemsBarChart />
                        </TopCategoriesContainer>
                        <RecentUpdates>
                            <Heading3>Recent System Updates</Heading3>
                            <UpdatesContainer>
                                <ul>
                                    <li>Version 0.1: Dashboard Update</li>
                                    <li>Version 0.1: Initial System Test</li>
                                </ul>
                            </UpdatesContainer>
                        </RecentUpdates>
                    </TimerCategoriesUpdateContainer>
                    <StatsProfilesContainer>
                        <FavoritesAndNotifications>
                            <LinkWrapper className="link" to="/">
                                <AcitiveSearchProfiles>
                                    <MenuLogo src="/ActiveProfilesIcon.png" />
                                    <h3>Search Profiles</h3>
                                </AcitiveSearchProfiles>
                            </LinkWrapper>
                            <LinkWrapper className="link" to="/">
                                <FavoritesContainer>
                                    <MenuLogo src="/FavoritesIcon2.png" />
                                    Saved Listings
                                </FavoritesContainer>
                            </LinkWrapper>
                        </FavoritesAndNotifications>
                        <ApiDailyContainer>
                            <Heading3>Api Usage Today</Heading3>
                            <ApiUsagePieChart />
                        </ApiDailyContainer>
                        <ApiMonthlyContainer>
                            <Heading3>Api Usage This Month</Heading3>
                            <ApiUsagePieChart />
                        </ApiMonthlyContainer>
                    </StatsProfilesContainer>
                </DashBoardContainer>
                
            </Homepage>
        </>
    )
}
export default Home

