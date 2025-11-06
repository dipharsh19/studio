
'use client';

import * as React from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import * as LucideIcons from 'lucide-react';

const iconNames = Object.keys(LucideIcons).filter(key => key.match(/^[A-Z]/));

type FormValues = {
  name: string;
  description: string;
  icon: string;
};

interface EditCategoryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onCategoryEdit: (data: FormValues) => void;
  category: {
      name: string;
      description: string;
      icon: string;
  }
}

export function EditCategoryDialog({ isOpen, onOpenChange, onCategoryEdit, category }: EditCategoryDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, setValue, control } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onCategoryEdit(data);
    onOpenChange(false);
  };

  React.useEffect(() => {
    if (isOpen && category) {
      setValue('name', category.name);
      setValue('description', category.description);
      setValue('icon', category.icon);
    } else {
        reset();
    }
  }, [isOpen, category, setValue, reset]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit Job Category</DialogTitle>
            <DialogDescription>
              Update the details for the "{category.name}" category.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Category Name</Label>
              <Input id="name" {...register("name", { required: "Category name is required" })} />
              {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" {...register("description", { required: "Description is required" })} />
              {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
            </div>
             <div className="space-y-2">
              <Label htmlFor="icon">Icon</Label>
              <Controller
                  name="icon"
                  control={control}
                  rules={{ required: 'Icon is required' }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select an icon" />
                        </SelectTrigger>
                        <SelectContent>
                            {iconNames.map(iconName => (
                                <SelectItem key={iconName} value={iconName}>{iconName}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  )}
                />
                {errors.icon && <p className="text-xs text-red-500">{errors.icon.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

    