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

type PropData = {
    name: string,
    deals: number,
    offers: number
}[];

type Props = {
    data: PropData
}

const OffersLineChart = ({data}: Props) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
        
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Line
                    type="monotone"
                    dataKey="deals"
                    stroke="#d86adf"
                    strokeWidth={2}
                    dot={false}
                />
                <Line
                    type="monotone"
                    dataKey="offers"
                    stroke="#39c6f0"
                    strokeWidth={2}
                    dot={false}
                />
                <CartesianGrid strokeDasharray="3 3" />
                <Legend/>
            </LineChart>
        </ResponsiveContainer>
    );
};

export default OffersLineChart;