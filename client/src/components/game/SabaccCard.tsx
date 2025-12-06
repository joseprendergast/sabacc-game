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
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

const sizeClasses = {
  sm: { width: 60, height: 84 },
  md: { width: 80, height: 112 },
  lg: { width: 100, height: 140 },
  xl: { width: 120, height: 168 },
};

const valueSymbols: Record<number, JSX.Element> = {
  1: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <path d="M20 5 L30 15 L30 25 L20 35 L10 25 L10 15 Z" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  2: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <rect x="10" y="10" width="20" height="20" fill="currentColor" />
    </svg>
  ),
  3: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <path d="M20 28 L8 12 L32 12 Z" fill="currentColor" />
    </svg>
  ),
  4: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <rect x="10" y="10" width="20" height="20" fill="currentColor" transform="rotate(45 20 20)" />
    </svg>
  ),
  5: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <path d="M20 5 L32 12 L32 28 L20 35 L8 28 L8 12 Z" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  ),
  6: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <path d="M8 20 A12 12 0 0 1 32 20" fill="currentColor" />
      <line x1="8" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  7: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <circle cx="20" cy="20" r="12" fill="currentColor" />
    </svg>
  ),
  8: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <path d="M20 4 L36 20 L20 36 L4 20 Z" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="20" cy="20" r="6" fill="currentColor" />
    </svg>
  ),
  9: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <path d="M20 5 L25 15 L36 17 L28 25 L30 36 L20 31 L10 36 L12 25 L4 17 L15 15 Z" fill="currentColor" />
    </svg>
  ),
  10: (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
      <line x1="20" y1="6" x2="20" y2="34" stroke="currentColor" strokeWidth="2" />
      <line x1="6" y1="20" x2="34" y2="20" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
};

const sylopSymbol = (
  <svg viewBox="0 0 50 50" className="w-full h-full">
    <path d="M25 5 L40 15 L40 35 L25 45 L10 35 L10 15 Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M18 18 L25 12 L32 18 L32 32 L25 38 L18 32 Z" fill="currentColor" />
  </svg>
);

const cardBackSymbol = (
  <svg viewBox="0 0 60 80" className="w-full h-full">
    <path 
      d="M15 15 L15 35 L25 40 L25 65 L35 65 L35 40 L45 35 L45 15 L35 20 L35 30 L25 30 L25 20 L15 15 Z" 
      fill="currentColor" 
      opacity="0.6"
    />
    <path 
      d="M15 15 L15 35 L25 40 L25 65 L35 65 L35 40 L45 35 L45 15 L35 20 L35 30 L25 30 L25 20 L15 15 Z" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5"
      opacity="0.8"
    />
  </svg>
);

function HexagonCard({ 
  children, 
  width, 
  height, 
  isPositive, 
  isBack = false,
  isSylop = false,
  selected = false,
  onClick,
  animated = false,
  className,
}: { 
  children: React.ReactNode;
  width: number;
  height: number;
  isPositive: boolean;
  isBack?: boolean;
  isSylop?: boolean;
  selected?: boolean;
  onClick?: () => void;
  animated?: boolean;
  className?: string;
}) {
  const hexPoints = `
    ${width * 0.15},${height * 0.12}
    ${width * 0.85},${height * 0.12}
    ${width},${height * 0.5}
    ${width * 0.85},${height * 0.88}
    ${width * 0.15},${height * 0.88}
    0,${height * 0.5}
  `;

  const innerHexPoints = `
    ${width * 0.2},${height * 0.16}
    ${width * 0.8},${height * 0.16}
    ${width * 0.92},${height * 0.5}
    ${width * 0.8},${height * 0.84}
    ${width * 0.2},${height * 0.84}
    ${width * 0.08},${height * 0.5}
  `;

  const bgGradient = isBack 
    ? (isPositive 
        ? "url(#goldBackGradient)" 
        : "url(#redBackGradient)")
    : (isPositive 
        ? "url(#creamGradient)" 
        : "url(#redGradient)");

  const borderColor = isPositive ? "#b8860b" : "#8b4513";
  const accentColor = isPositive ? "#daa520" : "#cd853f";

  return (
    <div 
      className={cn(
        "relative cursor-pointer transition-all duration-200",
        selected && "drop-shadow-[0_0_15px_rgba(74,144,226,0.7)]",
        onClick && "hover:-translate-y-1",
        animated && "animate-card-deal",
        className
      )}
      style={{ width, height }}
      onClick={onClick}
    >
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        className={cn(
          "drop-shadow-lg",
          selected && "ring-2 ring-accent"
        )}
      >
        <defs>
          <linearGradient id="creamGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5f5dc" />
            <stop offset="30%" stopColor="#faf8f0" />
            <stop offset="70%" stopColor="#e8e4d4" />
            <stop offset="100%" stopColor="#d4d0c0" />
          </linearGradient>
          <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b3a3a" />
            <stop offset="30%" stopColor="#a04040" />
            <stop offset="70%" stopColor="#7a3030" />
            <stop offset="100%" stopColor="#5a2020" />
          </linearGradient>
          <linearGradient id="goldBackGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#daa520" />
            <stop offset="30%" stopColor="#f0c040" />
            <stop offset="70%" stopColor="#c89010" />
            <stop offset="100%" stopColor="#a07008" />
          </linearGradient>
          <linearGradient id="redBackGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b3a3a" />
            <stop offset="30%" stopColor="#a04545" />
            <stop offset="70%" stopColor="#7a3030" />
            <stop offset="100%" stopColor="#5a2020" />
          </linearGradient>
        </defs>
        
        <polygon 
          points={hexPoints} 
          fill={bgGradient}
          stroke={borderColor}
          strokeWidth="2"
        />
        
        {!isBack && (
          <polygon 
            points={innerHexPoints} 
            fill="none"
            stroke={accentColor}
            strokeWidth="1.5"
            opacity="0.6"
          />
        )}
        
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

function AurebeshNumber({ value, size, isPositive, isTop = true }: { 
  value: number; 
  size: "sm" | "md" | "lg" | "xl";
  isPositive: boolean;
  isTop?: boolean;
}) {
  const displayValue = Math.abs(value);
  const fontSize = size === "sm" ? "text-[8px]" : size === "md" ? "text-[10px]" : size === "lg" ? "text-xs" : "text-sm";
  const color = isPositive ? "text-amber-700" : "text-gray-200";
  
  return (
    <span 
      className={cn(
        fontSize, 
        color, 
        "font-bold tracking-tight",
        !isTop && "rotate-180"
      )}
    >
      {displayValue}
    </span>
  );
}

export default function SabaccCard({
  card,
  faceDown = false,
  selected = false,
  onClick,
  className,
  size = "md",
  animated = false,
}: SabaccCardProps) {
  const { width, height } = sizeClasses[size];
  const isSylop = card?.value === 0;
  const isPositive = card ? card.value >= 0 : true;
  const absValue = card ? Math.abs(card.value) : 0;

  if (faceDown || !card) {
    return (
      <HexagonCard
        width={width}
        height={height}
        isPositive={true}
        isBack
        selected={selected}
        onClick={onClick}
        animated={animated}
        className={className}
      >
        <div className="w-3/5 h-3/5 text-amber-900/70">
          {cardBackSymbol}
        </div>
      </HexagonCard>
    );
  }

  const symbolColor = isPositive ? "text-amber-600" : "text-gray-200";
  const symbolSize = size === "sm" ? "w-6 h-6" : size === "md" ? "w-8 h-8" : size === "lg" ? "w-10 h-10" : "w-12 h-12";

  return (
    <HexagonCard
      width={width}
      height={height}
      isPositive={isPositive}
      isSylop={isSylop}
      selected={selected}
      onClick={onClick}
      animated={animated}
      className={className}
    >
      <div 
        className="absolute inset-0 flex flex-col items-center justify-between py-[15%] px-[10%]"
        data-testid={`card-${card.suit}-${card.value}`}
      >
        <div className="flex w-full justify-between items-start">
          <AurebeshNumber value={card.value} size={size} isPositive={isPositive} isTop />
          <div className={cn("w-3 h-3", symbolColor, "opacity-60")}>
            {absValue > 0 && absValue <= 10 && valueSymbols[absValue]}
          </div>
        </div>
        
        <div className={cn(symbolSize, symbolColor, "flex items-center justify-center")}>
          {isSylop ? sylopSymbol : (absValue > 0 && absValue <= 10 ? valueSymbols[absValue] : null)}
        </div>
        
        <div className="flex w-full justify-between items-end rotate-180">
          <AurebeshNumber value={card.value} size={size} isPositive={isPositive} isTop={false} />
          <div className={cn("w-3 h-3", symbolColor, "opacity-60")}>
            {absValue > 0 && absValue <= 10 && valueSymbols[absValue]}
          </div>
        </div>
      </div>
    </HexagonCard>
  );
}
