'use client';

import { useForm, SubmitHandler } from 'react-hook-form';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { Appliance } from '@/lib/types';
import { useState } from 'react';

interface AddApplianceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type FormValues = {
  name: string;
  current: number;
  expected: number;
};

export default function AddApplianceDialog({ open, onOpenChange }: AddApplianceDialogProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
  const [, setUser] = useAtom(userAtom);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    setIsLoading(true);
    
    // Simulate async action
    setTimeout(() => {
      const newAppliance: Appliance = {
        current: Number(data.current),
        expected: Number(data.expected),
      };

      setUser(prev => ({
        ...prev,
        appliances: {
          ...prev.appliances,
          [data.name]: newAppliance
        },
        totalUsage: prev.totalUsage + newAppliance.current,
      }));

      toast({
        title: "Appliance Added!",
        description: `${data.name} has been added to your dashboard.`,
      });
      
      setIsLoading(false);
      onOpenChange(false);
      reset();
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Appliance</DialogTitle>
          <DialogDescription>
            Enter the details for your new appliance to track its usage.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Appliance Name</Label>
            <Input id="name" {...register('name', { required: 'Appliance name is required' })} placeholder="e.g., Microwave Oven" />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="current">Current Usage (kWh)</Label>
              <Input id="current" type="number" step="0.1" {...register('current', { required: 'Current usage is required', valueAsNumber: true })} placeholder="e.g., 1.5" />
              {errors.current && <p className="text-xs text-destructive">{errors.current.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="expected">Expected Usage (kWh)</Label>
              <Input id="expected" type="number" step="0.1" {...register('expected', { required: 'Expected usage is required', valueAsNumber: true })} placeholder="e.g., 0.8" />
              {errors.expected && <p className="text-xs text-destructive">{errors.expected.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Appliance
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
