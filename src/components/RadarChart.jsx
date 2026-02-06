import {
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';

export default function RadarChartComponent({ scores }) {
  const data = [
    { name: 'Governante', value: scores.governante },
    { name: 'Cuidadora', value: scores.cuidadora },
    { name: 'Amante', value: scores.amante },
  ];

  return (
    <div className="flex justify-center mb-8">
      <div className="w-[280px] h-[280px] lg:w-[360px] lg:h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadar data={data} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke="#222222" />
            <PolarAngleAxis dataKey="name" tick={{ fill: '#999999', fontSize: 12 }} />
            <PolarRadiusAxis domain={[0, 25]} tick={false} axisLine={false} />
            <Radar
              dataKey="value"
              stroke="#FFFFFF"
              strokeWidth={2}
              fill="#FFFFFF"
              fillOpacity={0.05}
            />
          </RechartsRadar>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
