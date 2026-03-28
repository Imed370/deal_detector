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

const data = [
  { name: "Mon", deals: 30, offers: 20 },
  { name: "Tue", deals: 45, offers: 35 },
  { name: "Wed", deals: 28, offers: 40 },
  { name: "Thu", deals: 50, offers: 30 },
  { name: "Fri", deals: 42, offers: 38 },
];

const OffersLineChart = () => {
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