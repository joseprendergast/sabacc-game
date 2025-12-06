import { cn } from "@/lib/utils";

export type CardSuit = "circle" | "square" | "triangle";
export type CardValue = -10 | -9 | -8 | -7 | -6 | -5 | -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface SabaccCardData {
  id: string;
  suit: CardSuit;
  value: CardValue;
}

interface SabaccCardProps {
  card?: SabaccCardData;
  faceDown?: boolean;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

const suitIcons: Record<CardSuit, JSX.Element> = {
  circle: (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
      <circle cx="12" cy="12" r="10" />
    </svg>
  ),
  square: (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
      <rect x="2" y="2" width="20" height="20" />
    </svg>
  ),
  triangle: (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
      <polygon points="12,2 22,22 2,22" />
    </svg>
  ),
};

const suitColors: Record<CardSuit, string> = {
  circle: "text-red-700",
  square: "text-emerald-700",
  triangle: "text-amber-600",
};

const sizeClasses = {
  sm: "w-16 h-24",
  md: "w-20 h-30",
  lg: "w-28 h-42",
};

export default function SabaccCard({
  card,
  faceDown = false,
  selected = false,
  onClick,
  className,
  size = "md",
  animated = false,
}: SabaccCardProps) {
  const isSylop = card?.value === 0;

  if (faceDown || !card) {
    return (
      <div
        onClick={onClick}
        className={cn(
          sizeClasses[size],
          "rounded-lg border-2 border-amber-900/60 cursor-pointer transition-all duration-200",
          "bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950",
          "flex items-center justify-center relative overflow-hidden",
          selected && "ring-2 ring-accent shadow-[0_0_15px_rgba(74,144,226,0.5)]",
          onClick && "hover:-translate-y-1",
          animated && "animate-card-deal",
          className
        )}
        data-testid="card-back"
      >
        <div className="absolute inset-2 border border-amber-700/40 rounded-md" />
        <div className="w-10 h-10 text-amber-600/60">
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="currentColor">
            <path d="M50 5 L65 35 L95 35 L70 55 L80 90 L50 70 L20 90 L30 55 L5 35 L35 35 Z" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        sizeClasses[size],
        "rounded-lg border cursor-pointer transition-all duration-200 relative",
        "bg-gradient-to-br from-gray-100 to-gray-200",
        "border-gray-300 shadow-md",
        selected && "ring-2 ring-accent shadow-[0_0_15px_rgba(74,144,226,0.5)] -translate-y-2",
        onClick && "hover:-translate-y-1",
        animated && "animate-card-deal",
        className
      )}
      data-testid={`card-${card.suit}-${card.value}`}
    >
      <div className="absolute inset-1 flex flex-col p-1">
        <div className={cn("flex items-center gap-0.5", suitColors[card.suit])}>
          <span className="text-sm font-bold">{card.value > 0 ? `+${card.value}` : card.value}</span>
          <div className="w-3 h-3">{suitIcons[card.suit]}</div>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          {isSylop ? (
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">0</div>
              <div className="text-[8px] uppercase tracking-wider text-amber-700 font-semibold">Sylop</div>
            </div>
          ) : (
            <div className={cn("text-3xl font-bold", suitColors[card.suit])}>
              {card.value > 0 ? `+${card.value}` : card.value}
            </div>
          )}
        </div>

        <div className={cn("flex items-center gap-0.5 rotate-180", suitColors[card.suit])}>
          <span className="text-sm font-bold">{card.value > 0 ? `+${card.value}` : card.value}</span>
          <div className="w-3 h-3">{suitIcons[card.suit]}</div>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 rounded-lg pointer-events-none" />
    </div>
  );
}
