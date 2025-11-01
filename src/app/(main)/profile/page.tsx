import UserProfileCard from '@/components/profile/user-profile-card';
import UsageHistoryChart from '@/components/profile/usage-history-chart';
import { mockUser } from '@/lib/mock-data';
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

export default function ProfilePage() {
  const { name, predictedSavings, usageHistory } = mockUser;

  return (
    <div className="space-y-8">
      <UserProfileCard name={name} />
      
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
        <Card>
          <CardHeader>
            <CardTitle>Add New Meter</CardTitle>
            <CardDescription>Simulate adding a new smart meter</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center h-full">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full h-full flex-col gap-2">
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
                  <AlertDialogAction>Add</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Last 7 Days Usage</h2>
        <UsageHistoryChart history={usageHistory} />
      </div>

    </div>
  );
}
