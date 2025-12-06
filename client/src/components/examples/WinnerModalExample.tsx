import { useState } from "react";
import { Button } from "@/components/ui/button";
import WinnerModal from "../game/WinnerModal";

export default function WinnerModalExample() {
  const [open, setOpen] = useState(false);

  const mockWinner = {
    id: "player",
    name: "You",
    credits: 1500,
    currentBet: 0,
    hand: [
      { id: "c1", suit: "circle" as const, value: 5 as const },
      { id: "c2", suit: "square" as const, value: -5 as const },
    ],
    isActive: false,
    isFolded: false,
    isDealer: false,
    isHuman: true,
  };

  return (
    <div className="flex justify-center">
      <Button onClick={() => setOpen(true)}>Show Winner Modal</Button>
      <WinnerModal
        open={open}
        winner={mockWinner}
        handType="Pure Sabacc!"
        winnings={450}
        isPlayerWin={true}
        onClose={() => setOpen(false)}
        onPlayAgain={() => {
          console.log("Play Again");
          setOpen(false);
        }}
      />
    </div>
  );
}
