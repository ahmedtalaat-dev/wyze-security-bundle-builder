import React from "react";
import {
  ACCESSORY_PRODUCTS,
  CAMERA_PRODUCTS,
  MONITORING_PLANS,
  SENSOR_PRODUCTS,
} from "../data/catalog";
import type { ReviewPanelProps } from "../types/security";
import {
  formatCurrency,
  getAccessoryLinePrices,
  getCameraLinePrices,
  getSensorLinePrices,
} from "../utils/pricing";
import { QuantityStepper } from "./QuantityStepper";
import {
  PlanStepIcon,
  ProductVisual,
  SatisfactionBadge,
  ShippingBadgeIcon,
} from "./icons/WyzeIcons";

export const ReviewPanel: React.FC<ReviewPanelProps> = ({
  config,
  totals,
  savedToastVisible,
  onCameraQtyChange,
  onSensorQtyChange,
  onAccessoryQtyChange,
  onJumpToStep,
  onCheckout,
  onSaveForLater,
}) => {
  const selectedCameras = CAMERA_PRODUCTS.filter(
    (cam) => (config.cameras[cam.id]?.quantity ?? 0) > 0,
  );
  const selectedSensors = SENSOR_PRODUCTS.filter(
    (sensor) => (config.sensors[sensor.id] ?? 0) > 0,
  );
  const selectedAccessories = ACCESSORY_PRODUCTS.filter(
    (acc) => (config.accessories[acc.id] ?? 0) > 0,
  );
  const selectedPlan = MONITORING_PLANS.find(
    (plan) => plan.id === config.planId,
  );

  const hasAnyItems =
    selectedCameras.length > 0 ||
    selectedSensors.length > 0 ||
    selectedAccessories.length > 0 ||
    Boolean(selectedPlan);

  return (
    <aside
      aria-label="Security system review"
      className="bg-[#EFF1FF] md:rounded-lg px-4 py-5 md:p-5 xl:px-10 xl:py-8 border-t md:border border-[#E4E7FA]"
    >
      {/* Mobile & Tablet REVIEW label */}
      <div className="xl:hidden text-[10px] font-medium tracking-[0.07em] uppercase text-[#7E8494] pb-2 mb-3 border-b border-[#DFE2F7]">
        REVIEW
      </div>

      <div className="xl:grid xl:grid-cols-[1.18fr_0.82fr] xl:gap-12 xl:items-start">
        {/* Left column: Header + Line items */}
        <div>
          <h2 className="text-[20px] md:text-[21px] xl:text-[23px] font-bold text-[#1B1E24] tracking-[-0.015em]">
            Your security system
          </h2>
          <p className="text-[12px] md:text-[12.5px] text-[#5C6270] leading-relaxed mt-1">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>

          <div className="mt-5 space-y-5">
            {/* CAMERAS */}
            <div>
              <div className="text-[10px] font-semibold tracking-[0.07em] uppercase text-[#9AA0AE] pb-1.5 border-b border-[#DFE2F7]">
                CAMERAS
              </div>
              {selectedCameras.length === 0 ? (
                <div className="py-3 flex items-center justify-between text-[12px] text-[#6E7483]">
                  <span>No cameras selected</span>
                  <button
                    type="button"
                    onClick={() => onJumpToStep("cameras")}
                    className="text-[#5034E5] font-semibold underline"
                  >
                    Add cameras
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4E7F9]">
                  {selectedCameras.map((camera) => {
                    const selection = config.cameras[camera.id];
                    const qty = selection?.quantity ?? 0;
                    const color = selection?.color ?? camera.defaultColor;
                    const prices = getCameraLinePrices(camera, qty);
                    const hasDiscount = prices.originalTotal > prices.saleTotal;

                    return (
                      <li
                        key={camera.id}
                        className="py-2.5 flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-md bg-white border border-[#E6E9F4] flex items-center justify-center shrink-0 p-0.5">
                            <ProductVisual
                              visualId={camera.visualId}
                              color={color}
                              className="w-8 h-8"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-medium text-[#1B1E24] leading-tight truncate">
                              {camera.name}
                            </p>
                            {camera.colors.length > 0 && (
                              <p className="text-[10.5px] text-[#7E8494] md:hidden xl:block">
                                {color}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <QuantityStepper
                            compact
                            value={qty}
                            min={0}
                            max={15}
                            itemName={camera.name}
                            onChange={(nextQty) =>
                              onCameraQtyChange(camera.id, nextQty)
                            }
                          />

                          <div className="w-[54px] xl:w-[104px] text-right tabular-nums flex flex-col xl:flex-row xl:items-baseline xl:justify-end xl:gap-2">
                            {hasDiscount && (
                              <span className="text-[11px] text-[#7E8494] line-through leading-tight">
                                {formatCurrency(prices.originalTotal)}
                              </span>
                            )}
                            <span className="text-[12.5px] font-bold text-[#5034E5] leading-tight">
                              {formatCurrency(prices.saleTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* SENSORS */}
            <div>
              <div className="text-[10px] font-semibold tracking-[0.07em] uppercase text-[#9AA0AE] pb-1.5 border-b border-[#DFE2F7]">
                SENSORS
              </div>
              {selectedSensors.length === 0 ? (
                <div className="py-3 flex items-center justify-between text-[12px] text-[#6E7483]">
                  <span>No sensors selected</span>
                  <button
                    type="button"
                    onClick={() => onJumpToStep("sensors")}
                    className="text-[#5034E5] font-semibold underline"
                  >
                    Add sensors
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4E7F9]">
                  {selectedSensors.map((sensor) => {
                    const qty = config.sensors[sensor.id] ?? 0;
                    const prices = getSensorLinePrices(sensor.id, qty);
                    const hasDiscount = prices.originalTotal > prices.saleTotal;

                    return (
                      <li
                        key={sensor.id}
                        className="py-2.5 flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-md bg-white border border-[#E6E9F4] flex items-center justify-center shrink-0 p-0.5">
                            <ProductVisual
                              visualId={sensor.visualId}
                              className="w-8 h-8"
                            />
                          </div>
                          <p className="text-[12.5px] font-medium text-[#1B1E24] leading-tight">
                            {sensor.name}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <QuantityStepper
                            compact
                            value={qty}
                            min={sensor.isRequired ? 1 : 0}
                            max={15}
                            itemName={sensor.name}
                            onChange={(nextQty) =>
                              onSensorQtyChange(sensor.id, nextQty)
                            }
                          />

                          <div className="w-[54px] xl:w-[104px] text-right tabular-nums flex flex-col xl:flex-row xl:items-baseline xl:justify-end xl:gap-2">
                            {hasDiscount && (
                              <span className="text-[11px] text-[#7E8494] line-through leading-tight">
                                {formatCurrency(prices.originalTotal)}
                              </span>
                            )}
                            <span className="text-[12.5px] font-bold text-[#5034E5] leading-tight">
                              {prices.isFree
                                ? "FREE"
                                : formatCurrency(prices.saleTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* ACCESSORIES */}
            <div>
              <div className="text-[10px] font-semibold tracking-[0.07em] uppercase text-[#9AA0AE] pb-1.5 border-b border-[#DFE2F7]">
                ACCESSORIES
              </div>
              {selectedAccessories.length === 0 ? (
                <div className="py-3 flex items-center justify-between text-[12px] text-[#6E7483]">
                  <span>No accessories selected</span>
                  <button
                    type="button"
                    onClick={() => onJumpToStep("protection")}
                    className="text-[#5034E5] font-semibold underline"
                  >
                    Add accessories
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4E7F9]">
                  {selectedAccessories.map((acc) => {
                    const qty = config.accessories[acc.id] ?? 0;
                    const prices = getAccessoryLinePrices(acc.id, qty);

                    return (
                      <li
                        key={acc.id}
                        className="py-2.5 flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div className="w-9 h-9 rounded-md bg-white border border-[#E6E9F4] flex items-center justify-center shrink-0 p-0.5">
                            <ProductVisual
                              visualId={acc.visualId}
                              className="w-8 h-8"
                            />
                          </div>
                          <p className="text-[12.5px] font-medium text-[#1B1E24] leading-tight">
                            {acc.name}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <QuantityStepper
                            compact
                            value={qty}
                            min={0}
                            max={15}
                            itemName={acc.name}
                            onChange={(nextQty) =>
                              onAccessoryQtyChange(acc.id, nextQty)
                            }
                          />

                          <div className="w-[54px] xl:w-[104px] text-right tabular-nums">
                            <span className="text-[12.5px] font-bold text-[#5034E5]">
                              {formatCurrency(prices.saleTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* PLAN / HOME MONITORING PLAN */}
            {selectedPlan && (
              <div>
                <div className="text-[10px] font-semibold tracking-[0.07em] uppercase text-[#9AA0AE] pb-1.5 border-b border-[#DFE2F7]">
                  <span className="md:hidden">HOME MONITORING PLAN</span>
                  <span className="hidden md:inline">PLAN</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-2.5 border-b border-[#DFE2F7]">
                  <button
                    type="button"
                    onClick={() => onJumpToStep("plan")}
                    className="flex items-center gap-2 text-left hover:opacity-80 transition-opacity"
                  >
                    <PlanStepIcon className="w-5 h-5 text-[#6E7483]" />
                    <span className="text-[13px] font-bold text-[#1B1E24]">
                      {selectedPlan.namePrefix}{" "}
                      {selectedPlan.nameAccent && (
                        <span className="text-[#5034E5]">
                          {selectedPlan.nameAccent}
                        </span>
                      )}
                    </span>
                  </button>

                  <div className="text-right tabular-nums flex flex-col xl:flex-row xl:items-baseline xl:gap-2">
                    {selectedPlan.originalMonthlyPrice >
                      selectedPlan.saleMonthlyPrice && (
                      <span className="text-[11px] text-[#7E8494] line-through leading-tight">
                        {formatCurrency(selectedPlan.originalMonthlyPrice)}/mo
                      </span>
                    )}
                    <span className="text-[12.5px] font-bold text-[#5034E5] leading-tight">
                      {selectedPlan.saleMonthlyPrice === 0
                        ? "FREE"
                        : `${formatCurrency(selectedPlan.saleMonthlyPrice)}/mo`}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* FAST SHIPPING */}
            <div className="flex items-center justify-between gap-2.5 pt-0.5">
              <div className="flex items-center gap-2.5">
                <ShippingBadgeIcon className="w-9 h-9" />
                <span className="text-[12.5px] font-medium text-[#1B1E24]">
                  Fast Shipping
                </span>
              </div>

              <div className="text-right tabular-nums flex flex-col xl:flex-row xl:items-baseline xl:gap-2">
                <span className="text-[11px] text-[#7E8494] line-through leading-tight">
                  {formatCurrency(totals.shippingOriginal)}
                </span>
                <span className="text-[12.5px] font-bold text-[#5034E5] leading-tight">
                  FREE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column (Desktop xl+) / Bottom block (Mobile & Tablet) */}
        <div className="mt-6 xl:mt-1 xl:pt-1">
          {/* Guarantee + Return Copy (Desktop shows text beside seal; Mobile/Tablet shows price beside seal) */}
          <div className="flex items-center justify-between xl:justify-start gap-4">
            <SatisfactionBadge className="w-[74px] h-[74px] xl:w-[88px] xl:h-[88px] shrink-0" />

            {/* Desktop return policy copy */}
            <div className="hidden xl:block">
              <h3 className="text-[14px] font-bold text-[#1B1E24]">
                30-day hassle-free returns
              </h3>
              <p className="text-[12.5px] text-[#4B5160] leading-snug mt-1 max-w-[270px]">
                If you&apos;re not totally in love with the product, we will
                refund you 100%.
              </p>
            </div>

            {/* Mobile & Tablet price block beside seal */}
            <div className="xl:hidden flex flex-col items-end">
              <span className="bg-[#5034E5] text-white text-[10.5px] font-semibold px-2.5 py-0.5 rounded tabular-nums">
                as low as {formatCurrency(totals.monthlyInstallment)}/mo
              </span>
              <div className="mt-1.5 flex items-baseline gap-1.5 tabular-nums">
                {totals.savingsTotal > 0 && (
                  <span className="text-[14px] text-[#7E8494] line-through font-medium">
                    {formatCurrency(totals.originalTotal)}
                  </span>
                )}
                <span className="text-[22px] font-extrabold text-[#5034E5] tracking-tight leading-none">
                  {formatCurrency(totals.finalTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Desktop price block below guarantee */}
          <div className="hidden xl:flex items-center justify-between gap-3 mt-5">
            <span className="bg-[#5034E5] text-white text-[11px] font-semibold px-2.5 py-1 rounded tabular-nums">
              as low as {formatCurrency(totals.monthlyInstallment)}/mo
            </span>
            <div className="flex items-baseline gap-2 tabular-nums">
              {totals.savingsTotal > 0 && (
                <span className="text-[15px] text-[#7E8494] line-through font-medium">
                  {formatCurrency(totals.originalTotal)}
                </span>
              )}
              <span className="text-[24px] font-extrabold text-[#5034E5] tracking-tight leading-none">
                {formatCurrency(totals.finalTotal)}
              </span>
            </div>
          </div>

          {/* Savings banner */}
          {totals.savingsTotal > 0 && (
            <p className="mt-3.5 text-center text-[11.5px] xl:text-[12px] font-semibold text-[#128A6A]">
              Congrats! You&apos;re saving {formatCurrency(totals.savingsTotal)}{" "}
              on your security bundle!
            </p>
          )}

          {/* Checkout button */}
          <button
            type="button"
            onClick={onCheckout}
            disabled={!hasAnyItems}
            className="mt-2.5 w-full py-2.5 px-4 rounded-md bg-[#5034E5] hover:bg-[#4126D1] active:bg-[#371EB8] disabled:bg-[#B4ACEF] disabled:cursor-not-allowed text-white text-[14px] font-semibold transition-colors shadow-sm"
          >
            Checkout
          </button>

          {/* Save for later */}
          <div className="mt-2.5 text-center">
            <button
              type="button"
              onClick={onSaveForLater}
              className="text-[11.5px] text-[#6B7180] underline hover:text-[#1B1E24] transition-colors"
            >
              Save my system for later
            </button>
            {savedToastVisible && (
              <p
                role="status"
                className="mt-1.5 text-[11.5px] font-semibold text-[#128A6A]"
              >
                Your security configuration has been saved!
              </p>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};
