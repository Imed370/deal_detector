import { RadialBarChart, RadialBar } from 'recharts';
import { useMetrics } from '../../../utils/queries';


const APIUsagePieChart = () => {

    const { data, isLoading, error } = useMetrics();

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error While Loading Data...</div>

    return (
        <RadialBarChart
            style={{ width: '100%', height: '100%'}}
            innerRadius="65%"
            outerRadius="100%"
            data={data}
            startAngle={90}
            endAngle={-270} 
            >
            
            <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={24}
                fontWeight="bold"
                fill={data[0].fill}
            >
                Limit:
            </text>
            <text
                x="50%"
                y="60%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={24}
                fontWeight="bold"
                fill={data[0].fill}
            >
                {data[0].value}
            </text>
            <RadialBar
                dataKey="value"
                cornerRadius={10}
                fill={data[0].fill}
                background
            />
        </RadialBarChart>
    );
};

export default APIUsagePieChart;