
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
import { useForm, SubmitHandler } from 'react-hook-form';

type FormValues = {
  name: string;
  head: string;
};

interface EditDepartmentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onDepartmentEdit: (data: FormValues) => void;
  department: {
      name: string;
      head: string;
  }
}

export function EditDepartmentDialog({ isOpen, onOpenChange, onDepartmentEdit, department }: EditDepartmentDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onDepartmentEdit(data);
    onOpenChange(false);
  };

  React.useEffect(() => {
    if (isOpen && department) {
      setValue('name', department.name);
      setValue('head', department.head);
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
              <Label htmlFor="head" className="text-right">Head</Label>
              <Input id="head" {...register("head", { required: "Department head is required" })} className="col-span-3" />
              {errors.head && <p className="col-span-4 text-xs text-red-500 text-right">{errors.head.message}</p>}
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
