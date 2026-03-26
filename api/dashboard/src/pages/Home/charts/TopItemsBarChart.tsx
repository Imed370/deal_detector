import styled from "styled-components";
import{
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
    ResponsiveContainer
} from "recharts"

const test_data = [
    {
        category_name: "Laptops",
        offers: 1767,
        deals: 137
    },
    {
        category_name: "Watches",
        offers: 245,
        deals: 53
    },
    {
        category_name: "Phones",
        offers: 2398,
        deals: 421
    },
    {
        category_name: "Consoles",
        offers: 1403,
        deals: 97
    },
    {
        category_name: "GPUs",
        offers: 867,
        deals: 56
    }
]


const TopItemsBarChart = () => {
    return(
        <>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={test_data} responsive>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category_name" />
                    <YAxis />
                    <Bar dataKey="offers" fill="#2563eb" />
                    <Bar dataKey="deals" fill="#8b5cf6" />
                    <Legend />
                </BarChart>
            </ResponsiveContainer>
        </>
    )
};
export default TopItemsBarChart;
