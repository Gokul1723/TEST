import { PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#4F46E5', '#6366F1', '#A5B4FC'];

export default function DonutChart({ value, label }) {
  const data = [{ name: label, value }, { name: 'Other', value: 100 - value }];

  return (
    <div className="flex flex-col items-center">
      <PieChart width={120} height={120}>
        <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={60} startAngle={90} endAngle={-270} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
      <div className="text-center mt-2">
        <p className="text-[13px] font-semibold">{label}</p>
        <p className="text-[20px] font-bold">{value} tickets</p>
      </div>
    </div>
  );
}
