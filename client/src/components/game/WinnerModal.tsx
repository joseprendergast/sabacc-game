import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Trophy, Skull } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Player } from "./PlayerArea";

interface WinnerModalProps {
  open: boolean;
  winner: Player | null;
  handType: string;
  winnings: number;
  isPlayerWin: boolean;
  onClose: () => void;
  onPlayAgain: () => void;
}

export default function WinnerModal({
  open,
  winner,
  handType,
  winnings,
  isPlayerWin,
  onClose,
  onPlayAgain,
}: WinnerModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-lg border-primary/30">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4">
            {isPlayerWin ? (
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center animate-pulse-glow">
                <Trophy className="w-10 h-10 text-primary" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center">
                <Skull className="w-10 h-10 text-destructive" />
              </div>
            )}
          </div>
          <DialogTitle className={cn(
            "text-3xl font-bold",
            isPlayerWin ? "text-primary" : "text-destructive"
          )}>
            {isPlayerWin ? "Victory!" : "Defeat"}
          </DialogTitle>
          <DialogDescription className="text-lg text-foreground/80 space-y-2">
            {winner && (
              <>
                <p className="font-semibold text-xl mt-2">{winner.name} wins!</p>
                <p className="text-accent">{handType}</p>
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 text-center">
          <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
            {isPlayerWin ? "You won" : "Lost"}
          </div>
          <div className={cn(
            "text-4xl font-bold",
            isPlayerWin ? "text-primary" : "text-destructive"
          )}>
            {isPlayerWin ? "+" : "-"}{winnings.toLocaleString()} credits
          </div>
        </div>

        <DialogFooter className="flex gap-2 sm:justify-center">
          <Button variant="outline" onClick={onClose} data-testid="button-close-modal">
            View Table
          </Button>
          <Button onClick={onPlayAgain} data-testid="button-play-again">
            Play Again
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
