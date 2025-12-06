import { useState } from "react";
import BettingControls from "../game/BettingControls";

export default function BettingControlsExample() {
  const [phase, setPhase] = useState<"betting" | "drawing">("betting");

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => setPhase("betting")}
          className={`px-3 py-1 rounded ${phase === "betting" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
        >
          Betting Phase
        </button>
        <button
          onClick={() => setPhase("drawing")}
          className={`px-3 py-1 rounded ${phase === "drawing" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
        >
          Drawing Phase
        </button>
      </div>
      <BettingControls
        phase={phase}
        currentBet={25}
        minRaise={5}
        maxBet={500}
        playerCredits={1000}
        canCheck={false}
        selectedCardId={phase === "drawing" ? "card-1" : null}
        onCall={() => console.log("Call")}
        onRaise={(amt) => console.log("Raise:", amt)}
        onFold={() => console.log("Fold")}
        onCheck={() => console.log("Check")}
        onDraw={() => console.log("Draw")}
        onStand={() => console.log("Stand")}
        onDiscard={() => console.log("Discard")}
      />
    </div>
  );
}
