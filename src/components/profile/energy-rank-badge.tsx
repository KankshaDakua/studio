import { Medal, Award, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface EnergyRankBadgeProps {
  savings: number;
}

export default function EnergyRankBadge({ savings }: EnergyRankBadgeProps) {
  let rank: 'Bronze' | 'Silver' | 'Gold';
  let Icon: React.ElementType;
  let colorClass: string;

  if (savings >= 600) {
    rank = 'Gold';
    Icon = Trophy;
    colorClass = 'text-yellow-400';
  } else if (savings >= 300) {
    rank = 'Silver';
    Icon = Award;
    colorClass = 'text-gray-400';
  } else {
    rank = 'Bronze';
    Icon = Medal;
    colorClass = 'text-yellow-600';
  }

  return (
    <div className="flex flex-col items-center gap-2 p-6 rounded-lg">
      <Icon className={cn("h-16 w-16", colorClass)} />
      <span className={cn("text-lg font-bold", colorClass)}>{rank} Saver</span>
    </div>
  );
}
