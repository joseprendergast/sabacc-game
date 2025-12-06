import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RotateCcw, Lightbulb, Volume2, VolumeX } from "lucide-react";
import ChipStack from "./ChipStack";

interface GameHUDProps {
  round: number;
  handPot: number;
  sabaccPot: number;
  shiftWarning: boolean;
  soundEnabled: boolean;
  onNewGame: () => void;
  onToggleSound: () => void;
  className?: string;
}

export default function GameHUD({
  round,
  handPot,
  sabaccPot,
  shiftWarning,
  soundEnabled,
  onNewGame,
  onToggleSound,
  className,
}: GameHUDProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)} data-testid="game-hud">
      <div className="flex items-center gap-6">
        <div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Round</span>
          <div className="text-2xl font-bold text-foreground" data-testid="round-number">{round}</div>
        </div>

        <div className="h-10 w-px bg-border" />

        <ChipStack amount={handPot} size="sm" label="Hand Pot" />
        
        <div className="h-10 w-px bg-border" />

        <ChipStack amount={sabaccPot} size="sm" label="Sabacc Pot" />
      </div>

      {shiftWarning && (
        <div className="flex items-center gap-2 px-4 py-2 bg-destructive/20 border border-destructive/50 rounded-lg animate-pulse">
          <Lightbulb className="w-5 h-5 text-destructive" />
          <span className="text-destructive font-semibold text-sm uppercase tracking-wider">
            Sabacc Shift Imminent!
          </span>
        </div>
      )}

      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          onClick={onToggleSound}
          data-testid="button-toggle-sound"
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </Button>

        <Button
          variant="outline"
          onClick={onNewGame}
          className="gap-2"
          data-testid="button-new-game"
        >
          <RotateCcw className="w-4 h-4" />
          New Game
        </Button>
      </div>
    </div>
  );
}
