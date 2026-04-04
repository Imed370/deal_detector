import TopItemsBarChart from "./charts/TopItemsBarChart"
import RecentDeals from "./charts/RecentDeals"
import ApiUsagePieChart from "./charts/APIUsagePieChart"
import OffersLineChart from "./charts/OffersLineChart"
import Navbar from "../../components/NavBar/Navbar"
import { useMetrics } from "../../utils/queries"
import { useUptime, formatUptime } from "../../utils/timehelper"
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

    const { data: metrics, isLoading, error } = useMetrics();
    const apiDataDaily = [
        { value: 5000, name: "limit", fill: "#ca08fa" },
        { value: metrics?.daily_count ?? 0, name: "today", fill: "#ca08fa" }
    ]

    const apiDataMonthly = [
        { value: 150000, name: "limit", fill: "#08cafa" },
        { value: metrics?.monthly_count ?? 0, name: "month", fill: "#08cafa" }
    ];
    const fetchTime = useUptime(metrics?.fetched_at)
    const upTime = useUptime(metrics?.started_at)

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
                                <TimerValue>{metrics ? formatUptime(upTime) : "Loading..."}</TimerValue>
                            </Uptime>
                            <FetchTime>
                                <TimerHeading>Last Fetch</TimerHeading>
                                <TimerValue>{metrics ? formatUptime(fetchTime) : "Loading..."}</TimerValue>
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
                            <ApiUsagePieChart data={apiDataDaily} isLoading={isLoading} error={error}/>
                        </ApiDailyContainer>
                        <ApiMonthlyContainer>
                            <Heading3>Api Usage This Month</Heading3>
                            <ApiUsagePieChart data={apiDataMonthly} isLoading={isLoading} error={error}/>
                        </ApiMonthlyContainer>
                    </StatsProfilesContainer>
                </DashBoardContainer>
                
            </Homepage>
        </>
    )
}
export default Home

