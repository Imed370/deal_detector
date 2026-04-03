import { RadialBarChart, RadialBar, Legend, Tooltip } from 'recharts';


type ApiData = {
    value: number,
    name: string
    fill: string
}[];

type Props = {
  data: ApiData;
};

const APIUsagePieChart = ({data}: Props) => {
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
        <Tooltip formatter={(v, _, props) => props.payload.value} />
    </RadialBarChart>
  );
};

export default APIUsagePieChart;