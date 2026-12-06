import React from "react";
import { Check } from "lucide-react";
import { MONITORING_PLANS } from "../data/catalog";
import { formatCurrency } from "../utils/pricing";
import type { PlanStepContentProps } from "../types/security";

export const PlanStepContent: React.FC<PlanStepContentProps> = ({
  selectedPlanId,
  onSelectPlan,
  onNextStep,
}) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {MONITORING_PLANS.map((plan) => {
          const isSelected = selectedPlanId === plan.id;
          const hasDiscount = plan.originalMonthlyPrice > plan.saleMonthlyPrice;

          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => onSelectPlan(plan.id)}
              aria-pressed={isSelected}
              className={`relative text-left bg-white rounded-lg p-4 transition-all flex flex-col cursor-pointer ${
                isSelected
                  ? "border-[1.5px] border-[#5E43EC] shadow-[0_3px_12px_rgba(80,52,229,0.09)]"
                  : "border border-[#EAECF2] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:border-[#CFD4E3]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  {plan.badgeText && (
                    <span className="inline-block bg-[#5034E5] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1.5">
                      {plan.badgeText}
                    </span>
                  )}
                  <h3 className="text-[15px] font-bold text-[#1B1E24]">
                    {plan.namePrefix}{" "}
                    {plan.nameAccent && (
                      <span className="text-[#5034E5]">{plan.nameAccent}</span>
                    )}
                  </h3>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected
                      ? "bg-[#5034E5] border-[#5034E5] text-white"
                      : "border-[#CFD5E2] bg-white"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                </span>
              </div>

              <p className="text-[12px] text-[#5C6270] leading-relaxed mt-1.5">
                {plan.description}
              </p>

              <ul className="mt-3 space-y-1.5 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-1.5 text-[11.5px] text-[#454B58]"
                  >
                    <Check
                      className="w-3.5 h-3.5 text-[#128A6A] shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-3 border-t border-[#F0F1F6] flex items-baseline justify-between">
                <span className="text-[11px] font-medium text-[#7B8190]">
                  {isSelected ? "Selected plan" : "Select plan"}
                </span>
                <div className="flex items-baseline gap-1.5 tabular-nums">
                  {hasDiscount && (
                    <span className="text-[11px] text-[#D94A27] line-through">
                      {formatCurrency(plan.originalMonthlyPrice)}/mo
                    </span>
                  )}
                  <span className="text-[14px] font-bold text-[#1B1E24]">
                    {plan.saleMonthlyPrice === 0
                      ? "FREE"
                      : `${formatCurrency(plan.saleMonthlyPrice)}/mo`}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={onNextStep}
          className="px-5 py-2 rounded-md border border-[#6E56EA] bg-white/80 hover:bg-white text-[#5034E5] text-[13px] font-semibold transition-colors shadow-xs"
        >
          Next: Choose your sensors
        </button>
      </div>
    </div>
  );
};
