import { cn } from "@/lib/utils";

interface ChipStackProps {
  amount: number;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const chipDenominations = [
  { value: 100, color: "bg-amber-500 border-amber-600" },
  { value: 25, color: "bg-emerald-500 border-emerald-600" },
  { value: 10, color: "bg-blue-500 border-blue-600" },
  { value: 5, color: "bg-red-500 border-red-600" },
  { value: 1, color: "bg-gray-400 border-gray-500" },
];

const sizeClasses = {
  sm: { chip: "w-6 h-6 text-[8px]", stack: "gap-0.5" },
  md: { chip: "w-8 h-8 text-xs", stack: "gap-1" },
  lg: { chip: "w-10 h-10 text-sm", stack: "gap-1" },
};

function getChipBreakdown(amount: number): { color: string; count: number }[] {
  const breakdown: { color: string; count: number }[] = [];
  let remaining = amount;

  for (const denom of chipDenominations) {
    const count = Math.floor(remaining / denom.value);
    if (count > 0) {
      breakdown.push({ color: denom.color, count: Math.min(count, 5) });
      remaining -= count * denom.value;
    }
  }

  return breakdown;
}

export default function ChipStack({ amount, size = "md", label, className }: ChipStackProps) {
  const chips = getChipBreakdown(amount);
  const { chip: chipClass, stack: stackClass } = sizeClasses[size];

  return (
    <div className={cn("flex flex-col items-center", className)} data-testid="chip-stack">
      {label && (
        <span className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{label}</span>
      )}
      <div className={cn("flex flex-row-reverse", stackClass)}>
        {chips.map((chipGroup, groupIndex) =>
          Array.from({ length: chipGroup.count }).map((_, i) => (
            <div
              key={`${groupIndex}-${i}`}
              className={cn(
                chipClass,
                chipGroup.color,
                "rounded-full border-2 flex items-center justify-center font-bold text-white shadow-md",
                "relative"
              )}
              style={{ marginLeft: i > 0 ? "-0.5rem" : 0 }}
            >
              <div className="absolute inset-1 border border-white/30 rounded-full" />
            </div>
          ))
        )}
      </div>
      <span className="text-primary font-bold mt-1" data-testid="chip-amount">
        {amount.toLocaleString()}
      </span>
    </div>
  );
}
