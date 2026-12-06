import React from "react";
import type { CameraCardProps } from "../types/security";
import { formatCurrency } from "../utils/pricing";
import { QuantityStepper } from "./QuantityStepper";
import { ProductVisual, SwatchMiniCameraIcon } from "./icons/WyzeIcons";

export const CameraCard: React.FC<CameraCardProps> = ({
  camera,
  quantity,
  selectedColor,
  isLastOddTabletCard = false,
  onQuantityChange,
  onColorChange,
  onLearnMore,
}) => {
  const isSelected = quantity > 0;
  const hasDiscount = camera.originalPrice > camera.salePrice;

  return (
    <article
      className={`relative bg-white rounded-lg p-3.5 transition-all flex flex-col md:flex-row xl:flex-col ${
        isSelected
          ? "border-[1.5px] border-[#5E43EC] shadow-[0_3px_12px_rgba(80,52,229,0.09)]"
          : "border border-[#EAECF2] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:border-[#CFD4E3]"
      } ${
        isLastOddTabletCard
          ? "md:col-span-2 md:w-[calc(50%-0.4375rem)] md:mx-auto xl:col-span-1 xl:w-full xl:mx-0"
          : ""
      }`}
    >
      {/* Product image */}
      <div className="relative flex items-center justify-center h-[112px] md:h-auto md:w-[112px] md:shrink-0 xl:w-full xl:h-[116px] mb-2 md:mb-0 md:mr-3 xl:mr-0 xl:mb-2">
        {camera.badgeText && (
          <span className="absolute top-0 left-0 bg-[#5034E5] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full leading-tight">
            {camera.badgeText}
          </span>
        )}
        <ProductVisual
          visualId={camera.visualId}
          color={selectedColor}
          className="w-24 h-24 md:w-[96px] md:h-[96px] xl:w-[104px] xl:h-[104px]"
        />
      </div>

      {/* Card body */}
      <div className="flex-1 flex flex-col min-w-0">
        <h3 className="text-[14px] font-bold text-[#1B1E24] leading-snug">
          {camera.name}
        </h3>

        <p className="text-[11.5px] leading-[1.42] text-[#5C6270] mt-1">
          {camera.description}{" "}
          <button
            type="button"
            onClick={() => onLearnMore(camera)}
            className="text-[#5034E5] underline font-medium hover:text-[#3B21C8] transition-colors inline cursor-pointer"
          >
            Learn More
          </button>
        </p>

        {/* Color Swatches */}
        {camera.colors.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-1.5 mt-2.5"
            role="radiogroup"
            aria-label={`${camera.name} color options`}
          >
            {camera.colors.map((color) => {
              const active = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onColorChange(camera.id, color)}
                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] border transition-colors cursor-pointer ${
                    active
                      ? "border-[#1E7C70] bg-[#ECF8F6] text-[#1B5E55] font-semibold"
                      : "border-[#DCE0EA] bg-white text-[#4A5060] hover:border-[#B6BCCB]"
                  }`}
                >
                  <SwatchMiniCameraIcon color={color} />
                  <span>{color}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Bottom stepper + prices */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <QuantityStepper
            value={quantity}
            min={0}
            max={15}
            itemName={camera.name}
            onChange={(nextQty) => onQuantityChange(camera.id, nextQty)}
          />

          <div className="flex items-baseline md:flex-col md:items-end xl:flex-row xl:items-baseline gap-1 md:gap-0 xl:gap-1.5 text-right tabular-nums">
            {hasDiscount && (
              <span className="text-[11px] font-medium text-[#D94A27] line-through">
                {formatCurrency(camera.originalPrice)}
              </span>
            )}
            <span className="text-[13px] font-semibold text-[#4B5160]">
              {formatCurrency(camera.salePrice)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
