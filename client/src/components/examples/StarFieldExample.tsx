import StarField from "../game/StarField";

export default function StarFieldExample() {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-lg">
      <StarField />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-primary text-xl font-bold">Animated Star Field Background</span>
      </div>
    </div>
  );
}
