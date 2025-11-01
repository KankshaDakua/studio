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
import { useState, useEffect } from 'react';

interface EditApplianceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applianceName: string;
  applianceData: Appliance;
}

type FormValues = {
  current: number;
  expected: number;
};

export default function EditApplianceDialog({ open, onOpenChange, applianceName, applianceData }: EditApplianceDialogProps) {
  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm<FormValues>();
  const [, setUser] = useAtom(userAtom);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (applianceData) {
      setValue('current', applianceData.current);
      setValue('expected', applianceData.expected);
    }
  }, [applianceData, setValue]);

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    setIsLoading(true);
    
    setTimeout(() => {
      const updatedAppliance: Appliance = {
        current: Number(data.current),
        expected: Number(data.expected),
      };

      setUser(prev => {
        const oldUsage = prev.appliances[applianceName]?.current || 0;
        const newTotalUsage = prev.totalUsage - oldUsage + updatedAppliance.current;
        
        return {
          ...prev,
          appliances: {
            ...prev.appliances,
            [applianceName]: updatedAppliance
          },
          totalUsage: newTotalUsage,
        }
      });

      toast({
        title: "Appliance Updated!",
        description: `${applianceName} has been updated.`,
      });
      
      setIsLoading(false);
      onOpenChange(false);
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {applianceName}</DialogTitle>
          <DialogDescription>
            Update the usage details for this appliance.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <div className="space-y-2">
                <Label htmlFor="name">Appliance Name</Label>
                <Input id="name" value={applianceName} disabled />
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
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
