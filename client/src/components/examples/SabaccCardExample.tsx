import SabaccCard from "../game/SabaccCard";

export default function SabaccCardExample() {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center p-4 bg-background/50 rounded-lg">
      <SabaccCard
        card={{ id: "1", suit: "circle", value: 8 }}
        size="lg"
      />
      <SabaccCard
        card={{ id: "2", suit: "square", value: -5 }}
        size="lg"
      />
      <SabaccCard
        card={{ id: "3", suit: "triangle", value: 0 }}
        size="lg"
      />
      <SabaccCard faceDown size="lg" />
      <SabaccCard
        card={{ id: "4", suit: "circle", value: -10 }}
        selected
        size="lg"
      />
    </div>
  );
}
