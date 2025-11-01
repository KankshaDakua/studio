import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface UserProfileCardProps {
    name: string;
}

export default function UserProfileCard({ name }: UserProfileCardProps) {
    const initials = name.split(' ').map(n => n[0]).join('');
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${name}`} />
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-2xl">Welcome, {name}!</CardTitle>
                        <p className="text-muted-foreground">Here is your energy profile summary.</p>
                    </div>
                </div>
            </CardHeader>
        </Card>
    )
}
