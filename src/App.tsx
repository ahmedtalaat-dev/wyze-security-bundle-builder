import { useEffect, useMemo, useState } from "react";
import { CameraCard } from "./components/CameraCard";
import { CheckoutModal } from "./components/CheckoutModal";
import { PlanStepContent } from "./components/PlanStepContent";
import { ProductModal } from "./components/ProductModal";
import { ProtectionStepContent } from "./components/ProtectionStepContent";
import { ReviewPanel } from "./components/ReviewPanel";
import { SensorsStepContent } from "./components/SensorsStepContent";
import { StepAccordion } from "./components/StepAccordion";
import {
  CameraStepIcon,
  PlanStepIcon,
  ProtectionStepIcon,
  SensorStepIcon,
} from "./components/icons/WyzeIcons";
import {
  ACCESSORY_PRODUCTS,
  CAMERA_PRODUCTS,
  INITIAL_CONFIGURATION,
  SENSOR_PRODUCTS,
} from "./data/catalog";
import type {
  CameraProduct,
  ColorFinish,
  SecurityConfigurationState,
  StepId,
} from "./types/security";
import { calculateBundleTotals } from "./utils/pricing";

const STORAGE_KEY = "wyze_security_bundle_v1";

export default function App() {
  const [config, setConfig] = useState<SecurityConfigurationState>(() => {
    if (typeof window === "undefined") return INITIAL_CONFIGURATION;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SecurityConfigurationState;
        if (
          parsed &&
          parsed.cameras &&
          parsed.sensors &&
          parsed.accessories &&
          parsed.planId
        ) {
          return parsed;
        }
      }
    } catch (error) {
      console.error("Failed to restore saved configuration:", error);
    }
    return INITIAL_CONFIGURATION;
  });

  const [expandedStep, setExpandedStep] = useState<StepId | null>("cameras");
  const [activeModalCamera, setActiveModalCamera] =
    useState<CameraProduct | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [savedToastVisible, setSavedToastVisible] = useState(false);

  useEffect(() => {
    if (!savedToastVisible) return;
    const timer = window.setTimeout(() => setSavedToastVisible(false), 3500);
    return () => window.clearTimeout(timer);
  }, [savedToastVisible]);

  const totals = useMemo(() => calculateBundleTotals(config), [config]);

  const selectedCamerasCount = useMemo(
    () =>
      CAMERA_PRODUCTS.filter(
        (cam) => (config.cameras[cam.id]?.quantity ?? 0) > 0,
      ).length,
    [config.cameras],
  );

  const selectedPlanCount = config.planId ? 1 : 0;

  const selectedSensorsCount = useMemo(
    () =>
      SENSOR_PRODUCTS.filter((sensor) => (config.sensors[sensor.id] ?? 0) > 0)
        .length,
    [config.sensors],
  );

  const selectedAccessoriesCount = useMemo(
    () =>
      ACCESSORY_PRODUCTS.filter((acc) => (config.accessories[acc.id] ?? 0) > 0)
        .length,
    [config.accessories],
  );

  const handleToggleStep = (stepId: StepId) => {
    setExpandedStep((prev) => (prev === stepId ? null : stepId));
  };

  const handleCameraQtyChange = (cameraId: string, nextQty: number) => {
    setConfig((prev) => ({
      ...prev,
      cameras: {
        ...prev.cameras,
        [cameraId]: {
          color:
            prev.cameras[cameraId]?.color ??
            CAMERA_PRODUCTS.find((c) => c.id === cameraId)?.defaultColor ??
            "White",
          quantity: Math.max(0, nextQty),
        },
      },
    }));
  };

  const handleCameraColorChange = (
    cameraId: string,
    nextColor: ColorFinish,
  ) => {
    setConfig((prev) => ({
      ...prev,
      cameras: {
        ...prev.cameras,
        [cameraId]: {
          quantity: prev.cameras[cameraId]?.quantity ?? 0,
          color: nextColor,
        },
      },
    }));
  };

  const handlePlanSelect = (planId: string) => {
    setConfig((prev) => ({ ...prev, planId }));
  };

  const handleSensorQtyChange = (sensorId: string, nextQty: number) => {
    const isRequired = SENSOR_PRODUCTS.find(
      (s) => s.id === sensorId,
    )?.isRequired;
    const clampedQty = isRequired ? Math.max(1, nextQty) : Math.max(0, nextQty);
    setConfig((prev) => ({
      ...prev,
      sensors: {
        ...prev.sensors,
        [sensorId]: clampedQty,
      },
    }));
  };

  const handleAccessoryQtyChange = (accessoryId: string, nextQty: number) => {
    setConfig((prev) => ({
      ...prev,
      accessories: {
        ...prev.accessories,
        [accessoryId]: Math.max(0, nextQty),
      },
    }));
  };

  const handleSaveForLater = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      setSavedToastVisible(true);
    } catch (error) {
      console.error("Failed to save configuration:", error);
      setSavedToastVisible(false);
    }
  };

  const handleJumpToStep = (stepId: StepId) => {
    setExpandedStep(stepId);
    const el = document.getElementById(`step-heading-${stepId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-white text-[#1B1E24]">
      <main className="max-w-[1280px] mx-auto px-0 md:px-6 lg:px-8 pt-5 pb-10 md:py-8">
        <h1 className="md:hidden text-center text-[22px] font-bold tracking-[-0.015em] text-[#1B1E24] mb-4 px-4">
          Let&apos;s get started!
        </h1>

        <div className="flex flex-col md:grid md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_356px] md:gap-6 md:items-start xl:flex xl:flex-col xl:gap-7">
          {/* Configurator Steps Column */}
          <div className="w-full space-y-0 md:space-y-2.5">
            {/* STEP 1 OF 4 */}
            <StepAccordion
              stepNumber={1}
              stepId="cameras"
              title="Choose your cameras"
              icon={<CameraStepIcon className="w-6 h-6" />}
              selectedCount={selectedCamerasCount}
              isExpanded={expandedStep === "cameras"}
              onToggle={handleToggleStep}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
                {CAMERA_PRODUCTS.map((camera, index) => {
                  const selection = config.cameras[camera.id];
                  const qty = selection?.quantity ?? 0;
                  const color = selection?.color ?? camera.defaultColor;

                  return (
                    <CameraCard
                      key={camera.id}
                      camera={camera}
                      quantity={qty}
                      selectedColor={color}
                      isLastOddTabletCard={
                        CAMERA_PRODUCTS.length % 2 === 1 &&
                        index === CAMERA_PRODUCTS.length - 1
                      }
                      onQuantityChange={handleCameraQtyChange}
                      onColorChange={handleCameraColorChange}
                      onLearnMore={setActiveModalCamera}
                    />
                  );
                })}
              </div>

              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpandedStep("plan")}
                  className="px-5 py-2 rounded-md border border-[#6E56EA] bg-white/85 hover:bg-white text-[#5034E5] text-[13px] font-semibold transition-colors shadow-xs"
                >
                  Next: Choose your plan
                </button>
              </div>
            </StepAccordion>

            {/* STEP 2 OF 4 */}
            <StepAccordion
              stepNumber={2}
              stepId="plan"
              title="Choose your plan"
              icon={<PlanStepIcon className="w-6 h-6" />}
              selectedCount={selectedPlanCount}
              isExpanded={expandedStep === "plan"}
              onToggle={handleToggleStep}
            >
              <PlanStepContent
                selectedPlanId={config.planId}
                onSelectPlan={handlePlanSelect}
                onNextStep={() => setExpandedStep("sensors")}
              />
            </StepAccordion>

            {/* STEP 3 OF 4 */}
            <StepAccordion
              stepNumber={3}
              stepId="sensors"
              title="Choose your sensors"
              icon={<SensorStepIcon className="w-6 h-6" />}
              selectedCount={selectedSensorsCount}
              isExpanded={expandedStep === "sensors"}
              onToggle={handleToggleStep}
            >
              <SensorsStepContent
                quantities={config.sensors}
                onQuantityChange={handleSensorQtyChange}
                onNextStep={() => setExpandedStep("protection")}
              />
            </StepAccordion>

            {/* STEP 4 OF 4 */}
            <StepAccordion
              stepNumber={4}
              stepId="protection"
              title="Add extra protection"
              icon={<ProtectionStepIcon className="w-6 h-6" />}
              selectedCount={selectedAccessoriesCount}
              isExpanded={expandedStep === "protection"}
              onToggle={handleToggleStep}
            >
              <ProtectionStepContent
                quantities={config.accessories}
                onQuantityChange={handleAccessoryQtyChange}
              />
            </StepAccordion>
          </div>

          {/* Review Summary */}
          <div className="w-full md:sticky md:top-6 xl:static">
            <ReviewPanel
              config={config}
              totals={totals}
              savedToastVisible={savedToastVisible}
              onCameraQtyChange={handleCameraQtyChange}
              onSensorQtyChange={handleSensorQtyChange}
              onAccessoryQtyChange={handleAccessoryQtyChange}
              onJumpToStep={handleJumpToStep}
              onCheckout={() => setIsCheckoutOpen(true)}
              onSaveForLater={handleSaveForLater}
            />
          </div>
        </div>
      </main>

      {/* Camera Specification Modal */}
      <ProductModal
        camera={activeModalCamera}
        selectedColor={
          activeModalCamera
            ? (config.cameras[activeModalCamera.id]?.color ??
              activeModalCamera.defaultColor)
            : "White"
        }
        currentQuantity={
          activeModalCamera
            ? (config.cameras[activeModalCamera.id]?.quantity ?? 0)
            : 0
        }
        onClose={() => setActiveModalCamera(null)}
        onAddToBundle={(cameraId) => {
          const current = config.cameras[cameraId]?.quantity ?? 0;
          handleCameraQtyChange(cameraId, current + 1);
        }}
      />

      {/* Bundle Checkout Confirmation Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        config={config}
        totals={totals}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
