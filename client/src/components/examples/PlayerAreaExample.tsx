import PlayerArea from "../game/PlayerArea";

export default function PlayerAreaExample() {
  const mockPlayer = {
    id: "player-1",
    name: "Lando",
    credits: 1500,
    currentBet: 50,
    hand: [
      { id: "c1", suit: "circle" as const, value: 5 as const },
      { id: "c2", suit: "square" as const, value: -3 as const },
      { id: "c3", suit: "triangle" as const, value: -2 as const },
    ],
    isActive: true,
    isFolded: false,
    isDealer: true,
    isHuman: true,
  };

  return (
    <div className="p-4 bg-background/50 rounded-lg">
      <PlayerArea
        player={mockPlayer}
        position="bottom"
        showCards
      />
    </div>
  );
}
