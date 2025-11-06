# **App Name**: EmPulse

## Core Features:

- Role-Based Authentication: Secure login with Firebase Authentication and role-based access control (admin/employee) using MySQL user roles to protect routes and functionalities.
- Employee Management: CRUD operations for employee records (create, read, update, soft delete) accessible by admins. Employee self-profile view with limited edit capability.
- Department & Job Category Management: CRUD operations for managing departments and job categories, accessible by admins only.
- Admin Dashboard: KPI dashboard displaying key employee metrics, department distribution, and quick actions for adding new employees, departments, and job categories. UI is generated based on MySQL data.
- Profile Management: Users can view and update their profiles, with limited field editing for employees and broader updates for admins.
- Activity Logging: Admin tool for monitoring the action logs such as log in times
- Employee Satisfaction Tool: AI-powered analysis of employee feedback surveys or comments, utilizing an LLM tool to derive sentiment and key areas for improvement in company culture and management practices.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for a professional and trustworthy feel.
- Background color: Light gray (#ECEFF1), providing a clean and neutral backdrop.
- Accent color: Amber (#FFC107) for highlighting key actions and important information.
- Body text: 'PT Sans' sans-serif, suitable for body text, creating modern look.
- Headline font: 'Playfair', serif, suitable for headlines; creates a classic professional feel
- Use modern and minimalist icons from a library like FontAwesome or Material Icons, with consistent styling.
- Card-based layout with soft shadows and rounded corners, providing a visually appealing and organized structure.
- Subtle transition animations and loading spinners to enhance user experience without being distracting.