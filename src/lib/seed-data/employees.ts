
import { UserRole } from "../types";

const generateEmployee = (id: string, firstName: string, lastName: string, details: any) => ({
  id,
  firstName,
  lastName,
  name: `${firstName} ${lastName}`,
  email: `${firstName.toLowerCase()}.${lastName.charAt(0).toLowerCase()}@example.com`,
  avatarUrl: `https://picsum.photos/seed/${id}/200/200`,
  role: 'employee' as UserRole,
  ...details
});

export const employees = [
  {
    id: 'ADM001',
    firstName: 'John',
    lastName: 'Smith',
    name: 'John Smith',
    email: 'john.smith@empulse.com',
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
    role: 'admin' as UserRole,
    jobTitle: 'System Administrator',
    departmentId: 'DEPT01',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2020-01-15',
    location: 'New York, NY',
    bio: 'Lead administrator for the EmPulse system.'
  },
  generateEmployee('EMP001', 'Alice', 'Johnson', {
    jobTitle: 'Sr. Software Engineer',
    departmentId: 'DEPT01',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2022-03-15',
    location: 'San Francisco, CA',
    phone: '555-0101',
    skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS'],
    managerId: 'ADM001',
    bio: 'Senior Engineer with a focus on backend systems and cloud infrastructure.'
  }),
  generateEmployee('EMP002', 'Bob', 'Williams', {
    jobTitle: 'Product Manager',
    departmentId: 'DEPT02',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2021-08-20',
    location: 'Remote',
    phone: '555-0102',
    skills: ['Agile', 'Roadmap Planning', 'User Research', 'JIRA'],
    managerId: 'ADM001',
    bio: 'Product Manager for the core platform features.'
  }),
  generateEmployee('EMP003', 'Charlie', 'Brown', {
    jobTitle: 'UI/UX Designer',
    departmentId: 'DEPT03',
    status: 'On Leave',
    employmentType: 'Contract',
    hireDate: '2023-01-10',
    location: 'Austin, TX',
    phone: '555-0103',
    skills: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping', 'User Research', 'Wireframing'],
    managerId: 'EMP002',
    bio: 'Creative UI/UX Designer with a passion for crafting beautiful and intuitive experiences.'
  }),
  generateEmployee('EMP004', 'Diana', 'Miller', {
    jobTitle: 'Marketing Specialist',
    departmentId: 'DEPT04',
    status: 'Active',
    employmentType: 'Part-time',
    hireDate: '2023-09-01',
    location: 'Remote',
    phone: '555-0104',
    skills: ['SEO', 'Content Marketing', 'Google Analytics'],
    managerId: 'ADM001',
    bio: 'Marketing Specialist focusing on digital campaigns and SEO.'
  }),
  generateEmployee('EMP005', 'Ethan', 'Davis', {
    jobTitle: 'HR Coordinator',
    departmentId: 'DEPT05',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2022-11-05',
    location: 'New York, NY',
    phone: '555-0105',
    skills: ['Recruiting', 'Onboarding', 'Employee Relations'],
    managerId: 'ADM001',
    bio: 'HR Coordinator managing the employee lifecycle.'
  }),
  generateEmployee('EMP006', 'AJ', 'Lee', {
    jobTitle: 'Jr. Software Engineer',
    departmentId: 'DEPT01',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2023-08-15',
    location: 'San Francisco, CA',
    phone: '555-0106',
    skills: ['React', 'JavaScript', 'CSS'],
    managerId: 'EMP001',
    bio: 'Junior developer passionate about frontend technologies.'
  }),
  generateEmployee('EMP007', 'Frank', 'Garcia', {
    jobTitle: 'Sales Manager',
    departmentId: 'DEPT06',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2021-05-25',
    location: 'Chicago, IL',
    phone: '555-0107',
    skills: ['Sales Strategy', 'Team Leadership', 'CRM'],
    managerId: 'ADM001',
    bio: 'Leading the sales team to new heights.'
  }),
  generateEmployee('EMP008', 'Grace', 'Martinez', {
    jobTitle: 'Customer Support Lead',
    departmentId: 'DEPT07',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2022-02-18',
    location: 'Remote',
    phone: '555-0108',
    skills: ['Zendesk', 'Customer Service', 'Problem Solving'],
    managerId: 'ADM001',
    bio: 'Ensuring our customers have the best experience.'
  }),
  generateEmployee('EMP009', 'Henry', 'Rodriguez', {
    jobTitle: 'QA Engineer',
    departmentId: 'DEPT08',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2023-03-20',
    location: 'San Francisco, CA',
    phone: '555-0109',
    skills: ['Manual Testing', 'Automation', 'JIRA'],
    managerId: 'EMP001',
    bio: 'Dedicated to ensuring product quality.'
  }),
  generateEmployee('EMP010', 'Ivy', 'Wilson', {
    jobTitle: 'Security Analyst',
    departmentId: 'DEPT09',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2022-09-10',
    location: 'New York, NY',
    phone: '555-0110',
    skills: ['Cybersecurity', 'Penetration Testing', 'SIEM'],
    managerId: 'ADM001',
    bio: 'Protecting our systems and data.'
  }),
];
