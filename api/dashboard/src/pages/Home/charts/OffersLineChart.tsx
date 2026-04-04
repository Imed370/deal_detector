import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import { useNewOffers } from "../../../utils/queries";


const OffersLineChart = () => {

    const { data, isLoading, error} = useNewOffers();

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error While Loading Data...</div>

    
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data["new_offers"]}>
        
                <XAxis dataKey="week_start" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Line
                    type="monotone"
                    dataKey="offer_count"
                    stroke="#d86adf"
                    strokeWidth={2}
                    dot={false}
                />
                {/* <Line
                    type="monotone"
                    dataKey="offers"
                    stroke="#39c6f0"
                    strokeWidth={2}
                    dot={false}
                /> */}
                <CartesianGrid strokeDasharray="3 3" />
                <Legend/>
            </LineChart>
        </ResponsiveContainer>
    );
};

export default OffersLineChart;