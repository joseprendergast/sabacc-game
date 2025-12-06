import { cn } from "@/lib/utils";
import SabaccCard, { type SabaccCardData } from "./SabaccCard";
import ChipStack from "./ChipStack";
import landoAvatar from "@assets/generated_images/lando-style_smuggler_portrait.png";
import qiraAvatar from "@assets/generated_images/qi'ra-style_criminal_portrait.png";
import tobiasAvatar from "@assets/generated_images/tobias-style_pilot_portrait.png";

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

const avatarMap: Record<string, string> = {
  "Lando": landoAvatar,
  "Qi'ra": qiraAvatar,
  "Tobias": tobiasAvatar,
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
  const isBottom = position === "bottom";
  const avatarSrc = avatarMap[player.name];

  return (
    <div
      className={cn(
        "flex gap-6 p-6 rounded-2xl transition-all duration-300",
        "bg-black/50 backdrop-blur-md border-2",
        player.isActive ? "border-accent shadow-[0_0_30px_rgba(74,144,226,0.5)]" : "border-white/10",
        player.isFolded && "opacity-40",
        positionClasses[position],
        isBottom && "min-w-[600px]",
        className
      )}
      data-testid={`player-area-${player.id}`}
    >
      <div className={cn("flex items-center gap-4", isVertical && "flex-col")}>
        <div className="relative">
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={player.name}
              className={cn(
                "w-20 h-20 rounded-full object-cover border-3",
                player.isActive ? "border-accent shadow-[0_0_15px_rgba(74,144,226,0.6)]" : "border-gray-600"
              )}
            />
          ) : (
            <div
              className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold",
                "bg-gradient-to-br from-primary/30 to-primary/10 border-3",
                player.isActive ? "border-accent" : "border-gray-600"
              )}
            >
              {player.isHuman ? "YOU" : player.name.charAt(0)}
            </div>
          )}
          {player.isDealer && (
            <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-lg">
              D
            </div>
          )}
        </div>
        
        <div className={cn("text-center", isVertical ? "mt-2" : "")}>
          <div className="font-bold text-xl text-foreground" data-testid={`player-name-${player.id}`}>
            {player.name}
          </div>
          <div className="text-base text-muted-foreground flex items-center gap-2 justify-center mt-1">
            <span className="text-primary font-mono text-lg">{player.credits.toLocaleString()}</span>
            <span>credits</span>
          </div>
        </div>
      </div>

      <div className={cn(
        "flex items-center justify-center",
        isVertical ? "flex-col gap-2" : "flex-row",
        isBottom ? "gap-4" : "gap-1"
      )}>
        {player.hand.map((card, index) => (
          <SabaccCard
            key={card.id}
            card={card}
            faceDown={!showCards && !player.isHuman}
            selected={selectedCardId === card.id}
            onClick={player.isHuman && onCardClick ? () => onCardClick(card.id) : undefined}
            size={isBottom ? "lg" : "sm"}
            animated
            className={cn(index > 0 && !isVertical && !isBottom && "-ml-4")}
          />
        ))}
      </div>

      {showCards && player.hand.length > 0 && (
        <div className="text-center flex flex-col justify-center">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">Hand Total</span>
          <div
            className={cn(
              "text-3xl font-bold mt-1",
              handTotal === 0 ? "text-primary animate-pulse-glow rounded-lg px-3 py-1" : 
              Math.abs(handTotal) > 23 ? "text-destructive" : "text-foreground"
            )}
            data-testid={`player-total-${player.id}`}
          >
            {handTotal > 0 ? `+${handTotal}` : handTotal}
          </div>
        </div>
      )}

      {player.currentBet > 0 && (
        <ChipStack amount={player.currentBet} size="md" label="Current Bet" />
      )}

      {player.isFolded && (
        <div className="text-destructive text-lg font-bold uppercase tracking-wider">
          Folded
        </div>
      )}
    </div>
  );
}
