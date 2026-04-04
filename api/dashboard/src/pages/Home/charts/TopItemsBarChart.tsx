import{
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
    ResponsiveContainer
} from "recharts"
import { useTopCategories } from "../../../utils/queries";

const TopItemsBarChart = () => {

    const { data, isLoading, error } = useTopCategories();

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error While Loading Data...</div>
    
    return(
        <>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data["top_categories"]} responsive layout="vertical">
                    <defs>
                        <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#20d7d2" />
                        <stop offset="45%" stopColor="#39c6f0" />
                        <stop offset="100%" stopColor="#6d7df7" />
                        </linearGradient>
                        <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d86adf" />
                        <stop offset="45%" stopColor="#a66cf5" />
                        <stop offset="100%" stopColor="#6f86f7" />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number"/>
                    <YAxis dataKey="name" type="category"/>
                    <Bar dataKey="offer_count" fill="url(#blueGradient)" />
                    {/* <Bar dataKey="deals" fill="url(#purpleGradient)" /> */}
                    <Legend />
                </BarChart>
            </ResponsiveContainer>
        </>
    )
};
export default TopItemsBarChart;
