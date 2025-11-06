
import { employees } from './employees';
import { formatISO } from 'date-fns';

const adminUser = employees.find(e => e.role === 'admin')!;

export const activity = [
  {
    id: 'ACT001',
    type: 'USER_ADDED',
    userId: adminUser.id,
    userName: adminUser.name,
    userAvatar: adminUser.avatarUrl,
    description: 'added a new employee: Diana Miller (EMP004)',
    timestamp: formatISO(new Date(Date.now() - 2 * 60 * 60 * 1000)), // 2 hours ago
  },
  {
    id: 'ACT002',
    type: 'DEPT_EDIT',
    userId: adminUser.id,
    userName: adminUser.name,
    userAvatar: adminUser.avatarUrl,
    description: 'updated the head of the Engineering department to Alice Johnson.',
    timestamp: formatISO(new Date(Date.now() - 5 * 60 * 60 * 1000)), // 5 hours ago
  },
  {
    id: 'ACT003',
    type: 'USER_LOGIN',
    userId: 'EMP003',
    userName: 'Charlie Brown',
    userAvatar: 'https://picsum.photos/seed/emp3/40/40',
    description: 'logged into the system.',
    timestamp: formatISO(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)), // 1 day ago
  },
    {
    id: 'ACT004',
    type: 'FEEDBACK_ANALYZED',
    userId: adminUser.id,
    userName: adminUser.name,
    userAvatar: adminUser.avatarUrl,
    description: 'analyzed a new piece of employee feedback.',
    timestamp: formatISO(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 - 60000)), // 1 day and 1 minute ago
  },
  {
    id: 'ACT005',
    type: 'JOB_ADD',
    userId: adminUser.id,
    userName: adminUser.name,
    userAvatar: adminUser.avatarUrl,
    description: 'added a new job category: Security.',
    timestamp: formatISO(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)), // 2 days ago
  },
  {
    id: 'ACT006',
    type: 'USER_LOGIN',
    userId: adminUser.id,
    userName: adminUser.name,
    userAvatar: adminUser.avatarUrl,
    description: 'logged into the system.',
    timestamp: formatISO(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 - 60000)), // 2 days and 1 minute ago
  },
];
