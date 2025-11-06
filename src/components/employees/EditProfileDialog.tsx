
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
import { useForm, SubmitHandler } from 'react-hook-form';

type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  location: string;
  bio?: string;
  jobCategory?: string;
};

type FormValues = {
  firstName: string;
  lastName: string;
  phone: string;
  location: string;
  jobCategory: string;
  bio: string;
};

interface EditProfileDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onProfileUpdate: (data: Partial<Employee>) => void;
  employee: Partial<Employee>;
}

export function EditProfileDialog({ isOpen, onOpenChange, onProfileUpdate, employee }: EditProfileDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onProfileUpdate(data);
    onOpenChange(false);
  };

  React.useEffect(() => {
    if (isOpen && employee) {
      setValue('firstName', employee.firstName || '');
      setValue('lastName', employee.lastName || '');
      setValue('phone', employee.phone || '');
      setValue('location', employee.location || '');
      setValue('jobCategory', employee.jobCategory || '');
      setValue('bio', employee.bio || '');
    } else {
        reset();
    }
  }, [isOpen, employee, setValue, reset]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit Your Profile</DialogTitle>
            <DialogDescription>
              Update your personal and contact information.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" {...register("firstName", { required: "First name is required" })} />
                    {errors.firstName && <p className="text-xs text-red-500">{errors.firstName.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" {...register("lastName", { required: "Last name is required" })} />
                    {errors.lastName && <p className="text-xs text-red-500">{errors.lastName.message}</p>}
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="jobCategory">Job Title</Label>
                <Input id="jobCategory" {...register("jobCategory", { required: "Job title is required" })} />
                {errors.jobCategory && <p className="text-xs text-red-500">{errors.jobCategory.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" {...register("phone")} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register("location", { required: "Location is required" })} />
                {errors.location && <p className="text-xs text-red-500">{errors.location.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="bio">About Me</Label>
                <Textarea id="bio" {...register("bio")} rows={4}/>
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
