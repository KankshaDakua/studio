'use client';

import { useState } from 'react';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Pencil, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function UserProfileCard() {
    const [user, setUser] = useAtom(userAtom);
    const { name } = user;
    const [isEditing, setIsEditing] = useState(false);
    const [tempName, setTempName] = useState(name);
    const { toast } = useToast();

    const handleSave = () => {
        setUser(prev => ({...prev, name: tempName}));
        setIsEditing(false);
        toast({
            title: "Profile Updated!",
            description: "Your name has been changed successfully.",
        });
    }

    const initials = tempName.split(' ').map(n => n[0]).join('');

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${tempName}`} />
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        {isEditing ? (
                             <div className="flex items-center gap-2">
                                <Input 
                                    value={tempName}
                                    onChange={(e) => setTempName(e.target.value)}
                                    className="text-2xl font-bold p-0 h-auto border-0 focus-visible:ring-0"
                                />
                             </div>
                        ) : (
                            <CardTitle className="text-2xl">Welcome, {name}!</CardTitle>
                        )}
                        <p className="text-muted-foreground">Here is your energy profile summary.</p>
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
            </CardHeader>
        </Card>
    )
}
