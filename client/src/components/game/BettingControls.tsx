import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { HandMetal, X, Check, Plus, ArrowRight, Trash2 } from "lucide-react";

export type GamePhase = "betting" | "drawing" | "showdown" | "waiting";

interface BettingControlsProps {
  phase: GamePhase;
  currentBet: number;
  minRaise: number;
  maxBet: number;
  playerCredits: number;
  canCheck: boolean;
  selectedCardId: string | null;
  onCall: () => void;
  onRaise: (amount: number) => void;
  onFold: () => void;
  onCheck: () => void;
  onDraw: () => void;
  onStand: () => void;
  onDiscard: () => void;
  className?: string;
}

const chipButtons = [5, 10, 25, 50, 100];

export default function BettingControls({
  phase,
  currentBet,
  minRaise,
  maxBet,
  playerCredits,
  canCheck,
  selectedCardId,
  onCall,
  onRaise,
  onFold,
  onCheck,
  onDraw,
  onStand,
  onDiscard,
  className,
}: BettingControlsProps) {
  const [raiseAmount, setRaiseAmount] = useState(minRaise);

  const handleRaise = () => {
    onRaise(raiseAmount);
    setRaiseAmount(minRaise);
  };

  if (phase === "waiting") {
    return (
      <div className={cn("p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10", className)}>
        <div className="text-center text-muted-foreground animate-pulse">
          Waiting for other players...
        </div>
      </div>
    );
  }

  if (phase === "showdown") {
    return (
      <div className={cn("p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10", className)}>
        <div className="text-center text-primary font-semibold text-lg">
          Showdown - Revealing hands!
        </div>
      </div>
    );
  }

  if (phase === "drawing") {
    return (
      <div
        className={cn(
          "p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10",
          "flex flex-col gap-4",
          className
        )}
        data-testid="drawing-controls"
      >
        <div className="text-center text-sm text-muted-foreground mb-2">
          Drawing Phase - Draw a card, discard, or stand
        </div>
        
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            onClick={onDraw}
            className="gap-2"
            data-testid="button-draw"
          >
            <Plus className="w-4 h-4" />
            Draw Card
          </Button>

          <Button
            onClick={onDiscard}
            variant="outline"
            disabled={!selectedCardId}
            className="gap-2"
            data-testid="button-discard"
          >
            <Trash2 className="w-4 h-4" />
            Discard Selected
          </Button>

          <Button
            onClick={onStand}
            variant="secondary"
            className="gap-2"
            data-testid="button-stand"
          >
            <HandMetal className="w-4 h-4" />
            Stand
          </Button>
        </div>

        {selectedCardId && (
          <div className="text-center text-xs text-accent">
            Card selected for discard
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10",
        "flex flex-col gap-4",
        className
      )}
      data-testid="betting-controls"
    >
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Current Bet:</span>
        <span className="text-primary font-bold">{currentBet} credits</span>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {chipButtons.map((chip) => (
          <Button
            key={chip}
            size="sm"
            variant="outline"
            onClick={() => setRaiseAmount((prev) => Math.min(prev + chip, maxBet))}
            disabled={raiseAmount + chip > maxBet}
            className="min-w-[50px]"
            data-testid={`button-chip-${chip}`}
          >
            +{chip}
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground w-16">Raise:</span>
        <Slider
          value={[raiseAmount]}
          onValueChange={([val]) => setRaiseAmount(val)}
          min={minRaise}
          max={maxBet}
          step={5}
          className="flex-1"
          data-testid="slider-raise"
        />
        <span className="text-primary font-mono w-16 text-right">{raiseAmount}</span>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {canCheck ? (
          <Button
            onClick={onCheck}
            variant="outline"
            className="gap-2 min-w-[100px]"
            data-testid="button-check"
          >
            <Check className="w-4 h-4" />
            Check
          </Button>
        ) : (
          <Button
            onClick={onCall}
            variant="outline"
            className="gap-2 min-w-[100px]"
            data-testid="button-call"
          >
            <ArrowRight className="w-4 h-4" />
            Call {currentBet}
          </Button>
        )}

        <Button
          onClick={handleRaise}
          disabled={raiseAmount > playerCredits}
          className="gap-2 min-w-[100px]"
          data-testid="button-raise"
        >
          <Plus className="w-4 h-4" />
          Raise {raiseAmount}
        </Button>

        <Button
          onClick={onFold}
          variant="destructive"
          className="gap-2 min-w-[100px]"
          data-testid="button-fold"
        >
          <X className="w-4 h-4" />
          Fold
        </Button>
      </div>

      <div className="text-center text-xs text-muted-foreground">
        Your credits: <span className="text-primary font-mono">{playerCredits.toLocaleString()}</span>
      </div>
    </div>
  );
}
