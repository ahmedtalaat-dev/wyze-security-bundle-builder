import React, { useEffect, useState } from "react";
import { CheckCircle2, ShieldCheck, X } from "lucide-react";
import {
  ACCESSORY_PRODUCTS,
  CAMERA_PRODUCTS,
  MONITORING_PLANS,
  SENSOR_PRODUCTS,
} from "../data/catalog";
import type { CheckoutModalProps } from "../types/security";
import { formatCurrency } from "../utils/pricing";

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  config,
  totals,
  onClose,
}) => {
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setOrderPlaced(false);
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedCameras = CAMERA_PRODUCTS.filter(
    (c) => (config.cameras[c.id]?.quantity ?? 0) > 0,
  );
  const selectedSensors = SENSOR_PRODUCTS.filter(
    (s) => (config.sensors[s.id] ?? 0) > 0,
  );
  const selectedAccessories = ACCESSORY_PRODUCTS.filter(
    (a) => (config.accessories[a.id] ?? 0) > 0,
  );
  const selectedPlan = MONITORING_PLANS.find((p) => p.id === config.planId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl border border-[#E5E7F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#EFF1FF] flex items-center justify-center text-[#5034E5]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="checkout-modal-title"
                className="text-[18px] font-bold text-[#1B1E24]"
              >
                {orderPlaced ? "Bundle Ready!" : "Confirm your security bundle"}
              </h3>
              <p className="text-[12px] text-[#5C6270]">
                {orderPlaced
                  ? "Your custom Wyze protection kit has been prepared."
                  : "30-day hassle-free returns & FREE fast shipping included."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1.5 rounded-lg text-[#6E7483] hover:bg-[#F3F4F8] hover:text-[#1B1E24] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlaced ? (
          <div className="mt-5 rounded-lg bg-[#ECF8F4] border border-[#CBECE1] p-4 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#128A6A] mx-auto" />
            <p className="mt-2 text-[14px] font-bold text-[#1B1E24]">
              Order summary confirmed ({formatCurrency(totals.finalTotal)})
            </p>
            <p className="mt-1 text-[12px] text-[#454B58]">
              You saved {formatCurrency(totals.savingsTotal)} with your custom
              Wyze bundle.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full py-2.5 rounded-md bg-[#5034E5] hover:bg-[#4126D1] text-white text-[13px] font-semibold transition-colors"
            >
              Return to configurator
            </button>
          </div>
        ) : (
          <>
            <div className="mt-4 rounded-lg bg-[#F7F8FE] border border-[#E4E7FA] p-4 space-y-2 text-[12.5px]">
              {selectedCameras.map((cam) => (
                <div key={cam.id} className="flex justify-between">
                  <span className="text-[#1B1E24] font-medium">
                    {config.cameras[cam.id].quantity}× {cam.name} (
                    {config.cameras[cam.id].color})
                  </span>
                </div>
              ))}
              {selectedSensors.map((sensor) => (
                <div key={sensor.id} className="flex justify-between">
                  <span className="text-[#1B1E24] font-medium">
                    {config.sensors[sensor.id]}× {sensor.name}
                  </span>
                </div>
              ))}
              {selectedAccessories.map((acc) => (
                <div key={acc.id} className="flex justify-between">
                  <span className="text-[#1B1E24] font-medium">
                    {config.accessories[acc.id]}× {acc.name}
                  </span>
                </div>
              ))}
              {selectedPlan && (
                <div className="pt-2 border-t border-[#E4E7F9] flex justify-between font-semibold text-[#5034E5]">
                  <span>
                    {selectedPlan.namePrefix} {selectedPlan.nameAccent}
                  </span>
                  <span>
                    {selectedPlan.saleMonthlyPrice === 0
                      ? "FREE"
                      : `${formatCurrency(selectedPlan.saleMonthlyPrice)}/mo`}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#ECEDF4] tabular-nums">
              <div>
                <p className="text-[11px] text-[#6E7483]">Total due today</p>
                <p className="text-[11.5px] font-semibold text-[#128A6A]">
                  Total bundle savings: {formatCurrency(totals.savingsTotal)}
                </p>
              </div>
              <div className="text-right">
                {totals.savingsTotal > 0 && (
                  <span className="text-[12px] text-[#7E8494] line-through mr-1.5">
                    {formatCurrency(totals.originalTotal)}
                  </span>
                )}
                <span className="text-[22px] font-extrabold text-[#5034E5]">
                  {formatCurrency(totals.finalTotal)}
                </span>
              </div>
            </div>

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-md border border-[#D4D8E4] text-[#454B58] text-[13px] font-semibold hover:bg-[#F7F8FB] transition-colors"
              >
                Keep editing
              </button>
              <button
                type="button"
                onClick={() => setOrderPlaced(true)}
                className="flex-1 py-2.5 rounded-md bg-[#5034E5] hover:bg-[#4126D1] text-white text-[13px] font-semibold transition-colors"
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
