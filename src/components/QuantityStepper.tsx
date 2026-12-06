import React from "react";
import { Minus, Plus } from "lucide-react";
import type { QuantityStepperProps } from "../types/security";

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  min = 0,
  max = 20,
  onChange,
  itemName,
  compact = false,
}) => {
  const canDecrement = value > min;
  const canIncrement = value < max;

  const buttonSize = compact ? "w-5 h-5" : "w-6 h-6";
  const iconSize = compact ? "w-2.5 h-2.5" : "w-3 h-3";

  return (
    <div className="inline-flex items-center gap-1.5 select-none">
      <button
        type="button"
        onClick={() => canDecrement && onChange(value - 1)}
        disabled={!canDecrement}
        aria-label={`Decrease quantity of ${itemName}`}
        className={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${
          canDecrement
            ? "bg-[#EEF0F6] text-[#4C5362] hover:bg-[#E1E4F4] hover:text-[#5034E5] cursor-pointer"
            : "bg-[#F4F5F8] text-[#C4C9D4] cursor-not-allowed"
        }`}
      >
        <Minus className={iconSize} strokeWidth={2.3} />
      </button>

      <span
        className={`${
          compact ? "min-w-[14px] text-[12px]" : "min-w-[16px] text-[13px]"
        } font-semibold text-[#1B1E24] text-center tabular-nums`}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => canIncrement && onChange(value + 1)}
        disabled={!canIncrement}
        aria-label={`Increase quantity of ${itemName}`}
        className={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${
          canIncrement
            ? "bg-[#EEF0F6] text-[#4C5362] hover:bg-[#E1E4F4] hover:text-[#5034E5] cursor-pointer"
            : "bg-[#F4F5F8] text-[#C4C9D4] cursor-not-allowed"
        }`}
      >
        <Plus className={iconSize} strokeWidth={2.3} />
      </button>
    </div>
  );
};
