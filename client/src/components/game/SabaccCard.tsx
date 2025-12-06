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
  sm: { width: 90, height: 135 },
  md: { width: 110, height: 165 },
  lg: { width: 130, height: 195 },
  xl: { width: 150, height: 225 },
};

function AuthenticHexCard({
  width,
  height,
  isPositive,
  isBack = false,
  selected = false,
  onClick,
  animated = false,
  className,
  value = 0,
}: {
  width: number;
  height: number;
  isPositive: boolean;
  isBack?: boolean;
  selected?: boolean;
  onClick?: () => void;
  animated?: boolean;
  className?: string;
  value?: number;
}) {
  const w = width;
  const h = height;
  
  const outerHex = `
    ${w * 0.32},0
    ${w * 0.68},0
    ${w},${h * 0.5}
    ${w * 0.68},${h}
    ${w * 0.32},${h}
    0,${h * 0.5}
  `;
  
  const innerHex = `
    ${w * 0.35},${h * 0.04}
    ${w * 0.65},${h * 0.04}
    ${w * 0.94},${h * 0.5}
    ${w * 0.65},${h * 0.96}
    ${w * 0.35},${h * 0.96}
    ${w * 0.06},${h * 0.5}
  `;

  const positiveColors = {
    bgStart: "#f5efe0",
    bgMid: "#ebe5d6",
    bgEnd: "#d8d2c3",
    frameOuter: "#8b7355",
    frameInner: "#c9a86c",
    accent: "#b8965a",
    symbol: "#9a7b4a",
  };

  const negativeColors = {
    bgStart: "#7a3535",
    bgMid: "#6b2c2c",
    bgEnd: "#5a2424",
    frameOuter: "#4a2020",
    frameInner: "#8b4a4a",
    accent: "#6b3a3a",
    symbol: "#d4a574",
  };

  const colors = isPositive ? positiveColors : negativeColors;
  const gradientId = `cardGrad-${isPositive ? 'pos' : 'neg'}-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div
      className={cn(
        "relative cursor-pointer transition-all duration-200",
        selected && "drop-shadow-[0_0_20px_rgba(74,144,226,0.8)]",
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
        className="drop-shadow-lg"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.bgStart} />
            <stop offset="50%" stopColor={colors.bgMid} />
            <stop offset="100%" stopColor={colors.bgEnd} />
          </linearGradient>
        </defs>

        <polygon
          points={outerHex}
          fill={colors.frameOuter}
        />

        <polygon
          points={innerHex}
          fill={`url(#${gradientId})`}
          stroke={colors.frameInner}
          strokeWidth="2"
        />

        {isBack ? (
          <>
            <polygon
              points={`${w * 0.42},${h * 0.08} ${w * 0.58},${h * 0.08} ${w * 0.58},${h * 0.92} ${w * 0.42},${h * 0.92}`}
              fill={colors.accent}
              opacity="0.9"
            />
            <polygon
              points={`${w * 0.15},${h * 0.35} ${w * 0.85},${h * 0.35} ${w * 0.85},${h * 0.45} ${w * 0.15},${h * 0.45}`}
              fill={colors.accent}
              opacity="0.9"
            />
            <polygon
              points={`${w * 0.15},${h * 0.55} ${w * 0.85},${h * 0.55} ${w * 0.85},${h * 0.65} ${w * 0.15},${h * 0.65}`}
              fill={colors.accent}
              opacity="0.9"
            />
            <polygon
              points={`${w * 0.35},${h * 0.06} ${w * 0.5},${h * 0.12} ${w * 0.42},${h * 0.12}`}
              fill={colors.frameInner}
            />
            <polygon
              points={`${w * 0.65},${h * 0.06} ${w * 0.5},${h * 0.12} ${w * 0.58},${h * 0.12}`}
              fill={colors.frameInner}
            />
            <polygon
              points={`${w * 0.35},${h * 0.94} ${w * 0.5},${h * 0.88} ${w * 0.42},${h * 0.88}`}
              fill={colors.frameInner}
            />
            <polygon
              points={`${w * 0.65},${h * 0.94} ${w * 0.5},${h * 0.88} ${w * 0.58},${h * 0.88}`}
              fill={colors.frameInner}
            />
          </>
        ) : (
          <>
            <polygon
              points={`${w * 0.35},${h * 0.06} ${w * 0.5},${h * 0.14} ${w * 0.42},${h * 0.06}`}
              fill={colors.accent}
            />
            <polygon
              points={`${w * 0.65},${h * 0.06} ${w * 0.5},${h * 0.14} ${w * 0.58},${h * 0.06}`}
              fill={colors.accent}
            />
            <polygon
              points={`${w * 0.35},${h * 0.94} ${w * 0.5},${h * 0.86} ${w * 0.42},${h * 0.94}`}
              fill={colors.accent}
            />
            <polygon
              points={`${w * 0.65},${h * 0.94} ${w * 0.5},${h * 0.86} ${w * 0.58},${h * 0.94}`}
              fill={colors.accent}
            />
            
            <rect
              x={w * 0.12}
              y={h * 0.38}
              width={w * 0.76}
              height={h * 0.06}
              fill={colors.accent}
              opacity="0.7"
            />
            <rect
              x={w * 0.12}
              y={h * 0.56}
              width={w * 0.76}
              height={h * 0.06}
              fill={colors.accent}
              opacity="0.7"
            />

            <ellipse
              cx={w * 0.5}
              cy={h * 0.5}
              rx={w * 0.22}
              ry={h * 0.14}
              fill={colors.accent}
              stroke={colors.frameInner}
              strokeWidth="2"
            />

            {value !== 0 && (
              <text
                x={w * 0.5}
                y={h * 0.54}
                textAnchor="middle"
                fill={isPositive ? "#5a4a3a" : "#f0e0d0"}
                fontSize={h * 0.12}
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                {Math.abs(value)}
              </text>
            )}

            {value === 0 && (
              <>
                <path
                  d={`M${w * 0.5} ${h * 0.38} 
                      L${w * 0.62} ${h * 0.44} 
                      L${w * 0.62} ${h * 0.56} 
                      L${w * 0.5} ${h * 0.62} 
                      L${w * 0.38} ${h * 0.56} 
                      L${w * 0.38} ${h * 0.44} Z`}
                  fill="none"
                  stroke={isPositive ? "#5a4a3a" : "#f0e0d0"}
                  strokeWidth="2"
                />
                <circle
                  cx={w * 0.5}
                  cy={h * 0.5}
                  r={w * 0.06}
                  fill={isPositive ? "#5a4a3a" : "#f0e0d0"}
                />
              </>
            )}
          </>
        )}
      </svg>
    </div>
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
  const isPositive = card ? card.value >= 0 : true;

  if (faceDown || !card) {
    return (
      <AuthenticHexCard
        width={width}
        height={height}
        isPositive={true}
        isBack
        selected={selected}
        onClick={onClick}
        animated={animated}
        className={className}
      />
    );
  }

  return (
    <div data-testid={`card-${card.suit}-${card.value}`}>
      <AuthenticHexCard
        width={width}
        height={height}
        isPositive={isPositive}
        selected={selected}
        onClick={onClick}
        animated={animated}
        className={className}
        value={card.value}
      />
    </div>
  );
}
