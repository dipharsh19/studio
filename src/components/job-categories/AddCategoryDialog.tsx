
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

interface AddCategoryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onCategoryAdd: (data: FormValues) => void;
}

export function AddCategoryDialog({ isOpen, onOpenChange, onCategoryAdd }: AddCategoryDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, control } = useForm<FormValues>({
    defaultValues: {
      icon: 'Briefcase'
    }
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onCategoryAdd(data);
    reset();
    onOpenChange(false);
  };

  React.useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New Job Category</DialogTitle>
            <DialogDescription>
              Enter the details for the new job category.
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
            <Button type="submit">Add Category</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

    