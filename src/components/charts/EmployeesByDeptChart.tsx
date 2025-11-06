'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { department: 'Engineering', employees: 45 },
  { department: 'Sales', employees: 22 },
  { department: 'Marketing', employees: 18 },
  { department: 'HR', employees: 8 },
  { department: 'Design', employees: 15 },
  { department: 'Support', employees: 12 },
  { department: 'QA', employees: 9 },
];

const chartConfig = {
  employees: {
    label: 'Employees',
    color: 'hsl(var(--primary))',
  },
};

export default function EmployeesByDeptChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <XAxis
            dataKey="department"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            width={30}
          />
          <Tooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar dataKey="employees" fill="var(--color-employees)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
