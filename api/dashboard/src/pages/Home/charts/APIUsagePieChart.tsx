import { RadialBarChart, RadialBar } from 'recharts';


type Props = {
    data: {
        value: number,
        name: string,
        fill: string
    }[];
    isLoading: boolean,
    error: unknown
};

const APIUsagePieChart = ({data, isLoading, error}: Props) => {
    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error...</div>
    return (
        <RadialBarChart
            style={{ width: '90%', height: '90%'}}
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