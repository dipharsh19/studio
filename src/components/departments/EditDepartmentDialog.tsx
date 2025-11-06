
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
import type { Employee } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormValues = {
  name: string;
  headId: string;
};

interface EditDepartmentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onDepartmentEdit: (data: FormValues) => void;
  department: {
      name: string;
      headId: string;
  };
  employees: Employee[];
}

export function EditDepartmentDialog({ isOpen, onOpenChange, onDepartmentEdit, department, employees }: EditDepartmentDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, setValue, control } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onDepartmentEdit(data);
    onOpenChange(false);
  };

  React.useEffect(() => {
    if (isOpen && department) {
      setValue('name', department.name);
      setValue('headId', department.headId);
    } else {
        reset();
    }
  }, [isOpen, department, setValue, reset]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit Department</DialogTitle>
            <DialogDescription>
              Update the details for the "{department.name}" department.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" {...register("name", { required: "Department name is required" })} className="col-span-3" />
              {errors.name && <p className="col-span-4 text-xs text-red-500 text-right">{errors.name.message}</p>}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="headId" className="text-right">Head</Label>
               <Controller
                  name="headId"
                  control={control}
                  rules={{ required: 'Department head is required' }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select head" />
                        </SelectTrigger>
                        <SelectContent>
                            {employees.map(emp => (
                                <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  )}
                />
              {errors.headId && <p className="col-span-4 text-xs text-red-500 text-right">{errors.headId.message}</p>}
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

    