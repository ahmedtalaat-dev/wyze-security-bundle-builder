import React from "react";
import { ACCESSORY_PRODUCTS } from "../data/catalog";
import { formatCurrency } from "../utils/pricing";
import { QuantityStepper } from "./QuantityStepper";
import { ProductVisual } from "./icons/WyzeIcons";

interface ProtectionStepContentProps {
  quantities: Record<string, number>;
  onQuantityChange: (accessoryId: string, nextQty: number) => void;
}

export const ProtectionStepContent: React.FC<ProtectionStepContentProps> = ({
  quantities,
  onQuantityChange,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      {ACCESSORY_PRODUCTS.map((accessory) => {
        const qty = quantities[accessory.id] ?? 0;
        const isSelected = qty > 0;

        return (
          <article
            key={accessory.id}
            className={`relative bg-white rounded-lg p-3.5 transition-all flex flex-col ${
              isSelected
                ? "border-[1.5px] border-[#5E43EC] shadow-[0_3px_12px_rgba(80,52,229,0.09)]"
                : "border border-[#EAECF2] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:border-[#CFD4E3]"
            }`}
          >
            <div className="relative flex items-center justify-center h-[92px] mb-2">
              <ProductVisual
                visualId={accessory.visualId}
                className="w-20 h-20"
              />
            </div>

            <h3 className="text-[14px] font-bold text-[#1B1E24] leading-snug">
              {accessory.name}
            </h3>
            <p className="text-[11.5px] leading-[1.42] text-[#5C6270] mt-1">
              {accessory.description}
            </p>

            <div className="mt-auto pt-3 flex items-center justify-between gap-2">
              <QuantityStepper
                value={qty}
                min={0}
                max={15}
                itemName={accessory.name}
                onChange={(nextQty) => onQuantityChange(accessory.id, nextQty)}
              />

              <span className="text-[13px] font-semibold text-[#4B5160] tabular-nums">
                {formatCurrency(accessory.salePrice)}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
};
