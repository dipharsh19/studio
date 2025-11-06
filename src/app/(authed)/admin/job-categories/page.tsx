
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
  type LucideIcon,
  Users,
  Package,
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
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
import { useCollection } from '@/firebase/firestore/use-collection';
import type { JobCategory, JobRole } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { addJobCategory, updateJobCategory, deleteJobCategory as deleteCategoryAction } from '@/lib/actions';

const iconMap: { [key: string]: LucideIcon } = {
  ...LucideIcons,
  Briefcase,
  Package,
};

export default function AdminJobCategoriesPage() {
    const { data: categories, loading: loadingCategories } = useCollection<JobCategory>('jobCategories');
    // We fetch all roles from all categories. This could be optimized if needed.
    // For now, we need a way to get all roles to display them.
    // A better approach might be a subcollection group query if performance becomes an issue.
    const { data: roles, loading: loadingRoles } = useCollection<JobRole>('jobRoles'); // This is a simplification.

    const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [selectedCategory, setSelectedCategory] = React.useState<JobCategory | null>(null);

    const handleAddCategory = async (newCategoryData: { name: string; description: string; icon: string; }) => {
        await addJobCategory(newCategoryData);
    };

    const handleEditClick = (category: JobCategory) => {
        setSelectedCategory(category);
        setIsEditDialogOpen(true);
    };

    const handleEditCategory = async (editedData: { name: string; description: string; icon: string; }) => {
        if (!selectedCategory) return;
        await updateJobCategory(selectedCategory.id, editedData);
    };
    
    const handleDeleteClick = (category: JobCategory) => {
        setSelectedCategory(category);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selectedCategory) return;
        await deleteCategoryAction(selectedCategory.id);
        setIsDeleteDialogOpen(false);
        setSelectedCategory(null);
    };

    const getRolesForCategory = (categoryId: string) => {
        return roles?.filter(role => role.categoryId === categoryId) || [];
    }

    const isLoading = loadingCategories || loadingRoles;

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Job Categories</h1>
        <Button size="sm" onClick={() => setIsAddDialogOpen(true)} disabled={isLoading}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Category
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
             Array.from({ length: 5 }).map((_, i) => (
                <Card key={i} className="flex flex-col">
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                                <Skeleton className="h-8 w-8 rounded-md" />
                                <div>
                                    <Skeleton className="h-5 w-24" />
                                    <Skeleton className="h-4 w-40 mt-1" />
                                </div>
                            </div>
                            <Skeleton className="h-8 w-8" />
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <Skeleton className="h-4 w-20" />
                         <div className="flex flex-wrap gap-2">
                           <Skeleton className="h-5 w-20 rounded-md" />
                           <Skeleton className="h-5 w-24 rounded-md" />
                         </div>
                    </CardContent>
                    <CardFooter>
                         <Skeleton className="h-4 w-28" />
                    </CardFooter>
                </Card>
             ))
        ) : categories?.map((cat) => {
          const Icon = iconMap[cat.icon] || Briefcase;
          const categoryRoles = getRolesForCategory(cat.id);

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
                    {categoryRoles.length > 0 ? categoryRoles.map(role => (
                        <Badge key={role.id} variant="secondary">{role.name}</Badge>
                    )) : <p className="text-xs text-muted-foreground">No jobs currently available.</p>}
                  </div>
              </div>
            </CardContent>
            <CardFooter>
                 <div className="flex items-center text-sm text-muted-foreground font-medium">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{categoryRoles.length} Total {categoryRoles.length === 1 ? 'Job' : 'Jobs'}</span>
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

    