import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HelpCircle } from "lucide-react";

interface RulesModalProps {
  className?: string;
}

export default function RulesModal({ className }: RulesModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className={className} data-testid="button-rules">
          <HelpCircle className="w-5 h-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-background/95 backdrop-blur-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Corellian Spike Sabacc Rules</DialogTitle>
          <DialogDescription>
            The legendary card game from a galaxy far, far away
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6 text-sm">
            <section>
              <h3 className="font-semibold text-lg text-foreground mb-2">Objective</h3>
              <p className="text-muted-foreground">
                Get a hand total as close to zero as possible. The best hand is exactly zero, 
                called a "Sabacc". The worst outcome is "Bombing Out" - going over +23 or below -23.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-lg text-foreground mb-2">The Deck</h3>
              <p className="text-muted-foreground">
                62 cards total: Three suits (Circles, Squares, Triangles) each containing 
                cards valued -10 to +10, plus two Sylop (zero value) cards.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-lg text-foreground mb-2">Hand Rankings</h3>
              <ul className="text-muted-foreground space-y-2">
                <li><span className="text-primary font-semibold">Pure Sabacc:</span> Exactly 0 with a pair (e.g., +5 and -5)</li>
                <li><span className="text-accent font-semibold">Sabacc:</span> Hand total equals exactly 0</li>
                <li><span className="text-foreground font-semibold">Nulrhek:</span> Closest to 0 without going over +/-23</li>
                <li><span className="text-destructive font-semibold">Bombing Out:</span> Total exceeds +23 or -23 (automatic loss)</li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-lg text-foreground mb-2">Gameplay</h3>
              <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Each player antes 1 credit to the Hand Pot and 2 to the Sabacc Pot</li>
                <li>Players receive 2 cards each</li>
                <li>Betting rounds alternate with drawing phases</li>
                <li>During drawing: Draw a new card, discard to the junk pile, or stand</li>
                <li>After 3 rounds, or when all but one player folds, showdown occurs</li>
              </ol>
            </section>

            <section>
              <h3 className="font-semibold text-lg text-foreground mb-2">The Sabacc Shift</h3>
              <p className="text-muted-foreground">
                At random intervals, the "Sabacc Shift" occurs - all unprotected cards in play 
                may randomly change values! This adds high-stakes drama to every hand.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-lg text-foreground mb-2">Winning</h3>
              <p className="text-muted-foreground">
                The winner takes the Hand Pot. If they have a Pure Sabacc or Sabacc (exactly 0), 
                they also win the Sabacc Pot!
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
