import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface SabaccShiftOverlayProps {
  isShifting: boolean;
  onComplete?: () => void;
}

export default function SabaccShiftOverlay({ isShifting, onComplete }: SabaccShiftOverlayProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isShifting) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isShifting, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center pointer-events-none",
        "bg-primary/20 animate-shift-flash"
      )}
      data-testid="sabacc-shift-overlay"
    >
      <div className="text-center space-y-4">
        <div className="text-6xl font-bold text-primary animate-pulse tracking-widest">
          SABACC SHIFT
        </div>
        <div className="text-xl text-foreground/80">
          The galaxy has spoken - cards are changing!
        </div>
      </div>
    </div>
  );
}
