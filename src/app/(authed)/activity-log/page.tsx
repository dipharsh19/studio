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
import { Button } from '@/components/ui/button';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { Activity } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { Timestamp } from 'firebase/firestore';


const activityIcons: Record<Activity['type'], { icon: LucideIcon; color: string }> = {
  USER_ADDED: { icon: UserPlus, color: 'text-blue-500' },
  USER_LOGIN: { icon: LogIn, color: 'text-green-500' },
  DEPT_EDIT: { icon: Building, color: 'text-purple-500' },
  JOB_ADD: { icon: Briefcase, color: 'text-orange-500' },
  FEEDBACK_ANALYZED: { icon: HeartPulse, color: 'text-pink-500' },
};

export default function AdminActivityLogPage() {
    const { data: activities, loading } = useCollection<Activity>('activityLog');
    
    // Sort activities by timestamp descending
    const sortedActivities = activities?.sort((a, b) => {
        const dateA = a.timestamp ? new Timestamp(a.timestamp.seconds, a.timestamp.nanoseconds).toDate() : new Date(0);
        const dateB = b.timestamp ? new Timestamp(b.timestamp.seconds, b.timestamp.nanoseconds).toDate() : new Date(0);
        return dateB.getTime() - dateA.getTime();
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Activity Log</h1>
        <Button variant="outline" disabled={loading}>Export Log</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent System Activity</CardTitle>
          <CardDescription>A log of all administrative and system actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {loading ? (
                 Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-start gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="flex-grow pt-1.5 space-y-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-3 w-1/4" />
                        </div>
                    </div>
                 ))
            ) : (
                sortedActivities?.map((activity, index) => {
                const Icon = activityIcons[activity.type]?.icon || UserPlus;
                const iconColor = activityIcons[activity.type]?.color || 'text-gray-500';
                const timestamp = activity.timestamp ? new Timestamp(activity.timestamp.seconds, activity.timestamp.nanoseconds).toDate() : new Date();

                return (
                <div key={activity.id} className="relative flex items-start gap-4">
                    {index < (sortedActivities?.length || 0) - 1 && <div className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-border" />}
                    <div className="flex-shrink-0 z-10">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-muted ${iconColor}`}>
                        <Icon className="h-5 w-5" />
                        </span>
                    </div>
                    <div className="flex-grow pt-1.5">
                        <p className="text-sm text-muted-foreground">
                            <span className="font-semibold text-foreground">{activity.userName}</span>{' '}
                            {activity.description}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(timestamp, { addSuffix: true })}</p>
                    </div>
                </div>
                )
                })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
