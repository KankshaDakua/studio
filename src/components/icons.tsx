import { AirVent, Fan, Refrigerator, Tv, Zap, Microwave } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const WashingMachineIcon = (props: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <circle cx="12" cy="13" r="4" />
    <path d="M12 8h.01" />
    <path d="M16 6h.01" />
  </svg>
);


export const Icons = {
  ac: AirVent,
  fridge: Refrigerator,
  tv: Tv,
  fan: Fan,
  washingMachine: WashingMachineIcon,
  microwave: Microwave,
  default: Zap,
};

export function getApplianceIcon(applianceName: string) {
  const lowerCaseName = applianceName.toLowerCase();
  if (lowerCaseName.includes('air conditioner') || lowerCaseName.includes('ac')) {
    return Icons.ac;
  }
  if (lowerCaseName.includes('refrigerator') || lowerCaseName.includes('fridge')) {
    return Icons.fridge;
  }
  if (lowerCaseName.includes('washing machine')) {
    return Icons.washingMachine;
  }
  if (lowerCaseName.includes('television') || lowerCaseName.includes('tv')) {
    return Icons.tv;
  }
  if (lowerCaseName.includes('fan')) {
    return Icons.fan;
  }
  if (lowerCaseName.includes('microwave')) {
    return Icons.microwave;
  }
  return Icons.default;
}
