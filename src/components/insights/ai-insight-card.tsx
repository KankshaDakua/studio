import { BrainCircuit } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface AiInsightCardProps {
    suggestion: string;
}

export default function AiInsightCard({ suggestion }: AiInsightCardProps) {
    return (
        <Card className="bg-accent/20 border-accent/50">
            <CardContent className="p-4 flex items-start gap-4">
                <BrainCircuit className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
                <p className="text-sm">{suggestion}</p>
            </CardContent>
        </Card>
    )
}
