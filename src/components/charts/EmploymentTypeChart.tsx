'use client';

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltipContent } from '@/components/ui/chart';
import type { Employee } from '@/lib/types';
import * as React from 'react';

interface EmploymentTypeChartProps {
    employees: Employee[];
}

const chartConfig = {
  count: {
    label: 'Count',
  },
  'Full-time': {
    label: 'Full-time',
    color: 'hsl(var(--chart-1))',
  },
  'Part-time': {
    label: 'Part-time',
    color: 'hsl(var(--chart-2))',
  },
  'Contract': {
    label: 'Contract',
    color: 'hsl(var(--chart-3))',
  },
  'Intern': {
    label: 'Intern',
    color: 'hsl(var(--chart-4))',
  },
};

export default function EmploymentTypeChart({ employees }: EmploymentTypeChartProps) {
    const chartData = React.useMemo(() => {
        const counts = employees.reduce((acc, emp) => {
            acc[emp.employmentType] = (acc[emp.employmentType] || 0) + 1;
            return acc;
        }, {} as Record<Employee['employmentType'], number>);

        return Object.entries(counts).map(([type, count]) => ({
            type,
            count,
            fill: `var(--color-${type.toLowerCase().replace('-','')})`,
        }));
  }, [employees]);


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
              <Cell key={`cell-${index}`} fill={chartConfig[entry.type as keyof typeof chartConfig]?.color || 'hsl(var(--chart-5))'} />
            ))}
          </Pie>
          <ChartLegend content={<ChartLegendContent nameKey="type" />} />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
