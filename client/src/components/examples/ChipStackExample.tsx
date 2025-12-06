import ChipStack from "../game/ChipStack";

export default function ChipStackExample() {
  return (
    <div className="flex gap-8 items-end justify-center p-4 bg-background/50 rounded-lg">
      <ChipStack amount={25} size="sm" label="Small Pot" />
      <ChipStack amount={150} size="md" label="Medium Pot" />
      <ChipStack amount={500} size="lg" label="Sabacc Pot" />
    </div>
  );
}
