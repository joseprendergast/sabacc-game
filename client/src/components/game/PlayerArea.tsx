import { cn } from "@/lib/utils";
import SabaccCard, { type SabaccCardData } from "./SabaccCard";
import ChipStack from "./ChipStack";

export interface Player {
  id: string;
  name: string;
  credits: number;
  currentBet: number;
  hand: SabaccCardData[];
  isActive: boolean;
  isFolded: boolean;
  isDealer: boolean;
  isHuman?: boolean;
}

interface PlayerAreaProps {
  player: Player;
  position: "top" | "left" | "right" | "bottom";
  showCards?: boolean;
  selectedCardId?: string | null;
  onCardClick?: (cardId: string) => void;
  className?: string;
}

const positionClasses: Record<string, string> = {
  top: "flex-col",
  bottom: "flex-col-reverse",
  left: "flex-row",
  right: "flex-row-reverse",
};

export default function PlayerArea({
  player,
  position,
  showCards = false,
  selectedCardId,
  onCardClick,
  className,
}: PlayerAreaProps) {
  const handTotal = player.hand.reduce((sum, card) => sum + card.value, 0);
  const isVertical = position === "left" || position === "right";

  return (
    <div
      className={cn(
        "flex gap-4 p-4 rounded-xl transition-all duration-300",
        "bg-black/40 backdrop-blur-sm border",
        player.isActive ? "border-accent shadow-[0_0_20px_rgba(74,144,226,0.4)]" : "border-white/10",
        player.isFolded && "opacity-50",
        positionClasses[position],
        className
      )}
      data-testid={`player-area-${player.id}`}
    >
      <div className={cn("flex items-center gap-3", isVertical && "flex-col")}>
        <div className="relative">
          <div
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold",
              "bg-gradient-to-br from-gray-700 to-gray-900 border-2",
              player.isActive ? "border-accent" : "border-gray-600"
            )}
          >
            {player.name.charAt(0)}
          </div>
          {player.isDealer && (
            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              D
            </div>
          )}
        </div>
        
        <div className={cn("text-center", isVertical ? "mt-2" : "")}>
          <div className="font-semibold text-foreground" data-testid={`player-name-${player.id}`}>
            {player.name}
          </div>
          <div className="text-sm text-muted-foreground flex items-center gap-1 justify-center">
            <span className="text-primary font-mono">{player.credits.toLocaleString()}</span>
            <span>credits</span>
          </div>
        </div>
      </div>

      <div className={cn("flex gap-2 items-center justify-center", isVertical ? "flex-col" : "flex-row")}>
        {player.hand.map((card, index) => (
          <SabaccCard
            key={card.id}
            card={card}
            faceDown={!showCards && !player.isHuman}
            selected={selectedCardId === card.id}
            onClick={player.isHuman && onCardClick ? () => onCardClick(card.id) : undefined}
            size="sm"
            animated
            className={cn(index > 0 && !isVertical && "-ml-4")}
          />
        ))}
      </div>

      {showCards && player.hand.length > 0 && (
        <div className="text-center">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Total</span>
          <div
            className={cn(
              "text-xl font-bold",
              handTotal === 0 ? "text-primary animate-pulse-glow rounded px-2" : 
              Math.abs(handTotal) > 23 ? "text-destructive" : "text-foreground"
            )}
            data-testid={`player-total-${player.id}`}
          >
            {handTotal > 0 ? `+${handTotal}` : handTotal}
          </div>
        </div>
      )}

      {player.currentBet > 0 && (
        <ChipStack amount={player.currentBet} size="sm" label="Bet" />
      )}

      {player.isFolded && (
        <div className="text-destructive text-sm font-semibold uppercase tracking-wider">
          Folded
        </div>
      )}
    </div>
  );
}
