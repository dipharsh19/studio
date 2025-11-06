
'use client';

import * as React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  MoreVertical,
  PlusCircle,
  Briefcase,
  Code,
  Paintbrush,
  Megaphone,
  BarChart,
  ShieldCheck,
  type LucideIcon,
  Users,
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { AddCategoryDialog } from '@/components/job-categories/AddCategoryDialog';
import { EditCategoryDialog } from '@/components/job-categories/EditCategoryDialog';
import { DeleteCategoryDialog } from '@/components/job-categories/DeleteCategoryDialog';

const initialCategories = [
  {
    id: 'CAT01',
    name: 'Engineering',
    description: 'Build and maintain our core products and infrastructure.',
    roles: ['Frontend Developer', 'Backend Developer', 'DevOps Engineer', 'QA Engineer', 'Mobile Developer'],
    icon: Code,
  },
  {
    id: 'CAT02',
    name: 'Design',
    description: 'Create beautiful and intuitive user experiences.',
    roles: ['UI/UX Designer', 'Product Designer', 'Graphic Designer'],
    icon: Paintbrush,
  },
  {
    id: 'CAT03',
    name: 'Marketing',
    description: 'Promote our brand and drive customer acquisition.',
    roles: ['Content Strategist', 'SEO Specialist', 'Social Media Manager', 'Email Marketer'],
    icon: Megaphone,
  },
  {
    id: 'CAT04',
    name: 'Sales',
    description: 'Drive revenue and build customer relationships.',
    roles: ['Account Executive', 'Sales Development Rep', 'Solutions Engineer', 'Sales Manager'],
    icon: BarChart,
  },
    {
    id: 'CAT05',
    name: 'Security',
    description: 'Protect our systems, data, and users from threats.',
    roles: ['Security Analyst', 'Penetration Tester'],
    icon: ShieldCheck,
  },
];

type JobCategory = {
    id: string;
    name: string;
    description: string;
    jobCount: number;
    icon: LucideIcon;
    roles: string[];
};

const processedCategories = initialCategories.map(cat => ({
    ...cat,
    jobCount: cat.roles.length,
}));


export default function AdminJobCategoriesPage() {
    const [categories, setCategories] = React.useState<JobCategory[]>(processedCategories);
    const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [selectedCategory, setSelectedCategory] = React.useState<JobCategory | null>(null);

    const handleAddCategory = (newCategoryData: { name: string; description: string; }) => {
        const newCategory: JobCategory = {
            ...newCategoryData,
            id: `CAT${String(categories.length + 1).padStart(2, '0')}`,
            jobCount: 0,
            icon: Briefcase,
            roles: [],
        };
        setCategories(prev => [...prev, newCategory]);
    };

    const handleEditClick = (category: JobCategory) => {
        setSelectedCategory(category);
        setIsEditDialogOpen(true);
    };

    const handleEditCategory = (editedData: { name: string; description: string; }) => {
        if (!selectedCategory) return;
        setCategories(prev => 
            prev.map(cat => 
                cat.id === selectedCategory.id ? { ...cat, ...editedData } : cat
            )
        );
    };
    
    const handleDeleteClick = (category: JobCategory) => {
        setSelectedCategory(category);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (!selectedCategory) return;
        setCategories(prev => prev.filter(cat => cat.id !== selectedCategory.id));
        setIsDeleteDialogOpen(false);
        setSelectedCategory(null);
    };

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Job Categories</h1>
        <Button size="sm" onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Category
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
          <Card key={cat.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                    <Icon className="h-8 w-8 text-primary" />
                    <div>
                        <CardTitle>{cat.name}</CardTitle>
                        <CardDescription>{cat.description}</CardDescription>
                    </div>
                </div>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditClick(cat)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteClick(cat)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div>
                  <h4 className="font-semibold text-sm mb-2">Available Jobs:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.roles.length > 0 ? cat.roles.map(role => (
                        <Badge key={role} variant="secondary">{role}</Badge>
                    )) : <p className="text-xs text-muted-foreground">No jobs currently available.</p>}
                  </div>
              </div>
            </CardContent>
            <CardFooter>
                 <div className="flex items-center text-sm text-muted-foreground font-medium">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{cat.jobCount} Total {cat.jobCount === 1 ? 'Job' : 'Jobs'}</span>
                 </div>
            </CardFooter>
          </Card>
        )})}
      </div>

       <AddCategoryDialog 
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onCategoryAdd={handleAddCategory}
      />
      {selectedCategory && (
          <EditCategoryDialog
            isOpen={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            onCategoryEdit={handleEditCategory}
            category={selectedCategory}
          />
      )}
      <DeleteCategoryDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleDeleteConfirm}
        categoryName={selectedCategory?.name || ''}
      />
    </div>
  );
}
