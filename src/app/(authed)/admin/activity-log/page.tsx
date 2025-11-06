
'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  UserPlus,
  LogIn,
  Building,
  Briefcase,
  type LucideIcon,
  HeartPulse,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Activity = {
  id: string;
  type: 'USER_ADDED' | 'USER_LOGIN' | 'DEPT_EDIT' | 'JOB_ADD' | 'FEEDBACK_ANALYZED';
  user: {
    name: string;
    avatar: string;
  };
  description: string;
  timestamp: string;
};

const activityData: Activity[] = [
  {
    id: 'ACT001',
    type: 'USER_ADDED',
    user: { name: 'Admin User', avatar: 'https://picsum.photos/seed/admin/40/40' },
    description: 'added a new employee: Diana Miller (EMP004)',
    timestamp: '2 hours ago',
  },
  {
    id: 'ACT002',
    type: 'DEPT_EDIT',
    user: { name: 'Admin User', avatar: 'https://picsum.photos/seed/admin/40/40' },
    description: 'updated the head of the Engineering department to Alice Johnson.',
    timestamp: '5 hours ago',
  },
  {
    id: 'ACT003',
    type: 'USER_LOGIN',
    user: { name: 'Employee User', avatar: 'https://picsum.photos/seed/employee/40/40' },
    description: 'logged into the system.',
    timestamp: '1 day ago',
  },
    {
    id: 'ACT004',
    type: 'FEEDBACK_ANALYZED',
    user: { name: 'Admin User', avatar: 'https://picsum.photos/seed/admin/40/40' },
    description: 'analyzed a new piece of employee feedback.',
    timestamp: '1 day ago',
  },
  {
    id: 'ACT005',
    type: 'JOB_ADD',
    user: { name: 'Admin User', avatar: 'https://picsum.photos/seed/admin/40/40' },
    description: 'added a new job category: Security.',
    timestamp: '2 days ago',
  },
  {
    id: 'ACT006',
    type: 'USER_LOGIN',
    user: { name: 'Admin User', avatar: 'https://picsum.photos/seed/admin/40/40' },
    description: 'logged into the system.',
    timestamp: '2 days ago',
  },
];

const activityIcons: Record<Activity['type'], { icon: LucideIcon; color: string }> = {
  USER_ADDED: { icon: UserPlus, color: 'text-blue-500' },
  USER_LOGIN: { icon: LogIn, color: 'text-green-500' },
  DEPT_EDIT: { icon: Building, color: 'text-purple-500' },
  JOB_ADD: { icon: Briefcase, color: 'text-orange-500' },
  FEEDBACK_ANALYZED: { icon: HeartPulse, color: 'text-pink-500' },
};

export default function AdminActivityLogPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Activity Log</h1>
        <Button variant="outline">Export Log</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent System Activity</CardTitle>
          <CardDescription>A log of all administrative and system actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {activityData.map((activity, index) => {
              const Icon = activityIcons[activity.type].icon;
              const iconColor = activityIcons[activity.type].color;
              return (
              <div key={activity.id} className="relative flex items-start gap-4">
                {index < activityData.length - 1 && <div className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-border" />}
                <div className="flex-shrink-0 z-10">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-muted ${iconColor}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                </div>
                <div className="flex-grow pt-1.5">
                    <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">{activity.user.name}</span>{' '}
                        {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
                </div>
              </div>
            )})}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
