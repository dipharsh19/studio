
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
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Department, Employee } from '@/lib/types';

type FormValues = Omit<Employee, 'id' | 'avatarUrl' | 'role' | 'name' | 'firstName' | 'lastName'> & { name: string };

interface AddEmployeeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onEmployeeAdd: (data: FormValues) => void;
  departments: Department[];
}

export function AddEmployeeDialog({ isOpen, onOpenChange, onEmployeeAdd, departments }: AddEmployeeDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, control } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onEmployeeAdd(data);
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
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>
              Fill in the details below to add a new employee to the system.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" {...register("name", { required: "Name is required" })} className="col-span-3" />
              {errors.name && <p className="col-span-4 text-xs text-red-500 text-right">{errors.name.message}</p>}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input id="email" type="email" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address"} })} className="col-span-3" />
              {errors.email && <p className="col-span-4 text-xs text-red-500 text-right">{errors.email.message}</p>}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="jobTitle" className="text-right">Role</Label>
              <Input id="jobTitle" {...register("jobTitle", { required: "Role is required" })} className="col-span-3" />
               {errors.jobTitle && <p className="col-span-4 text-xs text-red-500 text-right">{errors.jobTitle.message}</p>}
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="departmentId" className="text-right">Department</Label>
               <Controller
                  name="departmentId"
                  control={control}
                  rules={{ required: 'Department is required' }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                            {departments.map(dept => (
                                <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  )}
                />
              {errors.departmentId && <p className="col-span-4 text-xs text-red-500 text-right">{errors.departmentId.message}</p>}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="employmentType" className="text-right">Type</Label>
               <Controller
                  name="employmentType"
                  control={control}
                  rules={{ required: 'Employment type is required' }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Full-time">Full-time</SelectItem>
                            <SelectItem value="Part-time">Part-time</SelectItem>
                            <SelectItem value="Contract">Contract</SelectItem>
                            <SelectItem value="Intern">Intern</SelectItem>
                        </SelectContent>
                    </Select>
                  )}
                />
              {errors.employmentType && <p className="col-span-4 text-xs text-red-500 text-right">{errors.employmentType.message}</p>}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="hireDate" className="text-right">Hire Date</Label>
              <Input id="hireDate" type="date" {...register("hireDate", { required: "Hire date is required" })} className="col-span-3" />
              {errors.hireDate && <p className="col-span-4 text-xs text-red-500 text-right">{errors.hireDate.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Add Employee</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

    