import React, { useEffect } from "react";
import { Check, X } from "lucide-react";
import type { ProductModalProps } from "../types/security";
import { formatCurrency } from "../utils/pricing";
import { ProductVisual } from "./icons/WyzeIcons";

export const ProductModal: React.FC<ProductModalProps> = ({
  camera,
  selectedColor,
  currentQuantity,
  onClose,
  onAddToBundle,
}) => {
  useEffect(() => {
    if (!camera) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [camera, onClose]);

  if (!camera) return null;

  const hasDiscount = camera.originalPrice > camera.salePrice;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-camera-title"
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl border border-[#E5E7F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {camera.badgeText && (
              <span className="inline-block bg-[#5034E5] text-white text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full mb-1.5">
                {camera.badgeText}
              </span>
            )}
            <h3
              id="modal-camera-title"
              className="text-[20px] font-bold text-[#1B1E24]"
            >
              {camera.name}
            </h3>
            <p className="text-[13px] text-[#5C6270] mt-0.5">
              {camera.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="p-1.5 rounded-lg text-[#6E7483] hover:bg-[#F3F4F8] hover:text-[#1B1E24] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center gap-5 rounded-lg bg-[#F7F8FE] p-4 border border-[#EAEDFA]">
          <ProductVisual
            visualId={camera.visualId}
            color={selectedColor}
            className="w-28 h-28 shrink-0"
          />
          <dl className="grid grid-cols-1 gap-2 text-[12.5px] w-full">
            <div>
              <dt className="text-[10.5px] uppercase tracking-wider font-semibold text-[#8A909E]">
                Resolution
              </dt>
              <dd className="font-semibold text-[#1B1E24]">
                {camera.specs.resolution}
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] uppercase tracking-wider font-semibold text-[#8A909E]">
                Coverage
              </dt>
              <dd className="font-semibold text-[#1B1E24]">
                {camera.specs.fieldOfView}
              </dd>
            </div>
            <div>
              <dt className="text-[10.5px] uppercase tracking-wider font-semibold text-[#8A909E]">
                Durability
              </dt>
              <dd className="font-semibold text-[#1B1E24]">
                {camera.specs.weatherRating}
              </dd>
            </div>
          </dl>
        </div>

        <ul className="mt-4 space-y-2">
          {camera.specs.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-[12.5px] text-[#454B58]"
            >
              <Check
                className="w-4 h-4 text-[#128A6A] shrink-0 mt-0.5"
                strokeWidth={2.5}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-[#ECEDF4] flex items-center justify-between gap-4">
          <div className="tabular-nums">
            {hasDiscount && (
              <span className="text-[12px] text-[#D94A27] line-through mr-2">
                {formatCurrency(camera.originalPrice)}
              </span>
            )}
            <span className="text-[20px] font-extrabold text-[#1B1E24]">
              {formatCurrency(camera.salePrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToBundle(camera.id);
              onClose();
            }}
            className="px-5 py-2.5 rounded-md bg-[#5034E5] hover:bg-[#4126D1] text-white text-[13px] font-semibold transition-colors"
          >
            {currentQuantity > 0
              ? `Add another (${currentQuantity} in bundle)`
              : "Add to security bundle"}
          </button>
        </div>
      </div>
    </div>
  );
};
