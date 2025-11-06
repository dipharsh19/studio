'use client';

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { type: 'Full-time', count: 110, fill: 'var(--color-full-time)' },
  { type: 'Part-time', count: 15, fill: 'var(--color-part-time)' },
  { type: 'Contract', count: 12, fill: 'var(--color-contract)' },
  { type: 'Intern', count: 5, fill: 'var(--color-intern)' },
];

const chartConfig = {
  count: {
    label: 'Count',
  },
  'full-time': {
    label: 'Full-time',
    color: 'hsl(var(--chart-1))',
  },
  'part-time': {
    label: 'Part-time',
    color: 'hsl(var(--chart-2))',
  },
  contract: {
    label: 'Contract',
    color: 'hsl(var(--chart-3))',
  },
  intern: {
    label: 'Intern',
    color: 'hsl(var(--chart-4))',
  },
};

export default function EmploymentTypeChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ResponsiveContainer>
        <PieChart>
          <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="type"
            innerRadius={60}
            strokeWidth={5}
          >
             {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <ChartLegend content={<ChartLegendContent nameKey="type" />} />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
