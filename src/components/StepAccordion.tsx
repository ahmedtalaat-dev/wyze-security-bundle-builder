import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { StepAccordionProps } from "../types/security";

export const StepAccordion: React.FC<StepAccordionProps> = ({
  stepNumber,
  totalSteps = 4,
  stepId,
  title,
  icon,
  selectedCount,
  isExpanded,
  onToggle,
  children,
}) => {
  return (
    <section
      aria-labelledby={`step-heading-${stepId}`}
      className={`transition-colors duration-200 ${
        isExpanded
          ? "bg-[#EFF1FF] md:rounded-lg border-y md:border border-[#E4E7FA]"
          : "bg-white border-t border-[#E4E6EE]"
      }`}
    >
      {/* Top step indicator strip */}
      <div
        className={`px-4 md:px-5 py-1.5 text-[10px] font-medium tracking-[0.07em] uppercase text-[#7E8494] border-b ${
          isExpanded ? "border-[#E1E4F8]" : "border-[#ECEDF3]"
        }`}
      >
        STEP {stepNumber} OF {totalSteps}
      </div>

      {/* Interactive step header */}
      <button
        type="button"
        id={`step-heading-${stepId}`}
        aria-expanded={isExpanded}
        onClick={() => onToggle(stepId)}
        className="w-full px-4 md:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#5034E5]/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5034E5]"
      >
        <span className="flex items-center gap-3 min-w-0">
          <span className="text-[#6B7180] shrink-0">{icon}</span>
          <span className="text-[17px] md:text-[18px] font-semibold text-[#1B1E24] tracking-[-0.01em] truncate">
            {title}
          </span>
        </span>

        <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#5034E5] shrink-0">
          <span className={isExpanded ? "inline" : "inline md:hidden"}>
            {selectedCount} selected
          </span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 fill-[#5034E5] text-[#5034E5]" />
          ) : (
            <ChevronDown className="w-4 h-4 fill-[#5034E5] text-[#5034E5]" />
          )}
        </span>
      </button>

      {/* Collapsible content */}
      {isExpanded && <div className="px-4 md:px-5 pb-5 pt-1">{children}</div>}
    </section>
  );
};
