'use client';

import UserProfileCard from '@/components/profile/user-profile-card';
import UsageHistoryChart from '@/components/profile/usage-history-chart';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import EnergyRankBadge from '@/components/profile/energy-rank-badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';
import SavingsGoalCard from '@/components/profile/savings-goal-card';

export default function ProfilePage() {
  const [user] = useAtom(userAtom);
  const { predictedSavings, usageHistory } = user;
  const { toast } = useToast();

  const handleAddMeter = () => {
    toast({
      title: "New Meter Paired!",
      description: "Dashboard data will be updated with the new meter readings.",
    })
  }

  return (
    <div className="space-y-8">
      <UserProfileCard />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Energy Rank</CardTitle>
            <CardDescription>Based on your predicted monthly savings</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center">
            <EnergyRankBadge savings={predictedSavings} />
          </CardContent>
        </Card>
        <SavingsGoalCard />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Last 7 Days Usage</h2>
        <UsageHistoryChart history={usageHistory} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Meter</CardTitle>
          <CardDescription>Simulate adding a new smart meter</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="w-full h-full flex-col gap-2 p-10">
                <PlusCircle className="h-8 w-8 text-primary" />
                <span>Simulate Meter</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Simulation Mode</AlertDialogTitle>
                <AlertDialogDescription>
                  This is a demo feature. Clicking 'Add' would normally pair a new smart meter and populate your dashboard with new data.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleAddMeter}>Add</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
