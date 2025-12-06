import RulesModal from "../game/RulesModal";

export default function RulesModalExample() {
  return (
    <div className="flex items-center justify-center gap-4 p-4 bg-background/50 rounded-lg">
      <span className="text-muted-foreground">Click the help icon to view rules:</span>
      <RulesModal />
    </div>
  );
}
