import { useState } from "react";
import GameHUD from "../game/GameHUD";

export default function GameHUDExample() {
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <div className="p-4 bg-background/50 rounded-lg">
      <GameHUD
        round={2}
        handPot={150}
        sabaccPot={300}
        shiftWarning={true}
        soundEnabled={soundEnabled}
        onNewGame={() => console.log("New Game")}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
      />
    </div>
  );
}
