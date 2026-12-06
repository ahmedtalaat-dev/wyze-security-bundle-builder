import React from "react";
import { SENSOR_PRODUCTS } from "../data/catalog";
import { formatCurrency } from "../utils/pricing";
import { QuantityStepper } from "./QuantityStepper";
import { ProductVisual } from "./icons/WyzeIcons";
import type { SensorsStepContentProps } from "../types/security";

export const SensorsStepContent: React.FC<SensorsStepContentProps> = ({
  quantities,
  onQuantityChange,
  onNextStep,
}) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {SENSOR_PRODUCTS.map((sensor) => {
          const qty = quantities[sensor.id] ?? 0;
          const isSelected = qty > 0;

          return (
            <article
              key={sensor.id}
              className={`relative bg-white rounded-lg p-3.5 transition-all flex flex-col ${
                isSelected
                  ? "border-[1.5px] border-[#5E43EC] shadow-[0_3px_12px_rgba(80,52,229,0.09)]"
                  : "border border-[#EAECF2] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:border-[#CFD4E3]"
              }`}
            >
              <div className="relative flex items-center justify-center h-[92px] mb-2">
                {sensor.badgeText && (
                  <span className="absolute top-0 left-0 bg-[#5034E5] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    {sensor.badgeText}
                  </span>
                )}
                <ProductVisual
                  visualId={sensor.visualId}
                  className="w-20 h-20"
                />
              </div>

              <h3 className="text-[14px] font-bold text-[#1B1E24] leading-snug">
                {sensor.name}
              </h3>
              <p className="text-[11.5px] leading-[1.42] text-[#5C6270] mt-1">
                {sensor.description}
              </p>

              <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                <QuantityStepper
                  value={qty}
                  min={sensor.isRequired ? 1 : 0}
                  max={15}
                  itemName={sensor.name}
                  onChange={(nextQty) => onQuantityChange(sensor.id, nextQty)}
                />

                <div className="flex items-baseline gap-1.5 tabular-nums">
                  {sensor.isFreeWithBundle ? (
                    <>
                      <span className="text-[11px] text-[#D94A27] line-through">
                        {formatCurrency(sensor.originalPrice)}
                      </span>
                      <span className="text-[13px] font-bold text-[#5034E5]">
                        FREE
                      </span>
                    </>
                  ) : (
                    <span className="text-[13px] font-semibold text-[#4B5160]">
                      {formatCurrency(sensor.salePrice)}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={onNextStep}
          className="px-5 py-2 rounded-md border border-[#6E56EA] bg-white/80 hover:bg-white text-[#5034E5] text-[13px] font-semibold transition-colors shadow-xs"
        >
          Next: Add extra protection
        </button>
      </div>
    </div>
  );
};
