'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { Department, Employee } from '@/lib/types';
import * as React from 'react';

interface EmployeesByDeptChartProps {
    employees: Employee[];
    departments: Department[];
}

const chartConfig = {
  employees: {
    label: 'Employees',
    color: 'hsl(var(--primary))',
  },
};

export default function EmployeesByDeptChart({ employees, departments }: EmployeesByDeptChartProps) {
  const chartData = React.useMemo(() => {
    return departments.map(dept => ({
      department: dept.name,
      employees: employees.filter(emp => emp.departmentId === dept.id).length,
    }));
  }, [employees, departments]);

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
