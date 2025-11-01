'use client';

import { useState } from 'react';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Target, Check, Pencil } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SavingsGoalCard() {
  const [user, setUser] = useAtom(userAtom);
  const { savingsGoal } = user;
  const [isEditing, setIsEditing] = useState(false);
  const [tempGoal, setTempGoal] = useState(savingsGoal);
  const { toast } = useToast();

  const handleSave = () => {
    setUser(prev => ({ ...prev, savingsGoal: Number(tempGoal) }));
    setIsEditing(false);
    toast({
      title: 'Savings Goal Updated!',
      description: `Your new monthly goal is ₹${tempGoal}.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Savings Goal</CardTitle>
        <CardDescription>Set a target for your monthly savings.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Target className="h-10 w-10 text-primary" />
          <div className="flex-1">
            {isEditing ? (
              <Input
                type="number"
                value={tempGoal}
                onChange={e => setTempGoal(Number(e.target.value))}
                className="text-2xl font-bold h-auto p-0 border-0 focus-visible:ring-0"
              />
            ) : (
              <p className="text-2xl font-bold">₹{savingsGoal}</p>
            )}
          </div>
          {isEditing ? (
            <Button size="icon" onClick={handleSave}>
              <Check />
            </Button>
          ) : (
            <Button size="icon" variant="ghost" onClick={() => setIsEditing(true)}>
              <Pencil />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
