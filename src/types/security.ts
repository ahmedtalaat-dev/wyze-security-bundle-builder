export type ColorFinish = "White" | "Grey" | "Black";

export type StepId = "cameras" | "plan" | "sensors" | "protection";

export type ProductVisualId =
  | "cam-v4"
  | "cam-pan-v3"
  | "cam-floodlight-v2"
  | "duo-cam-doorbell"
  | "battery-cam-pro"
  | "motion-sensor"
  | "sense-hub"
  | "entry-sensor"
  | "climate-sensor"
  | "microsd-256"
  | "sense-keypad"
  | "alarm-siren";

export interface CameraProduct {
  id: string;
  visualId: ProductVisualId;
  name: string;
  description: string;
  badgeText?: string;
  colors: ColorFinish[];
  defaultColor: ColorFinish;
  originalPrice: number;
  salePrice: number;
  /** Optional multi-unit bundle unit pricing reflected in summary when qty >= 2 */
  multiUnitOriginalPrice?: number;
  multiUnitSalePrice?: number;
  specs: {
    resolution: string;
    fieldOfView: string;
    weatherRating: string;
    highlights: string[];
  };
}

export interface MonitoringPlan {
  id: string;
  namePrefix: string;
  nameAccent?: string;
  description: string;
  badgeText?: string;
  originalMonthlyPrice: number;
  saleMonthlyPrice: number;
  features: string[];
}

export interface SensorProduct {
  id: string;
  visualId: ProductVisualId;
  name: string;
  description: string;
  badgeText?: string;
  originalPrice: number;
  salePrice: number;
  isFreeWithBundle?: boolean;
  isRequired?: boolean;
}

export interface AccessoryProduct {
  id: string;
  visualId: ProductVisualId;
  name: string;
  description: string;
  badgeText?: string;
  originalPrice: number;
  salePrice: number;
}

export interface CameraSelectionState {
  quantity: number;
  color: ColorFinish;
}

export interface SecurityConfigurationState {
  cameras: Record<string, CameraSelectionState>;
  planId: string;
  sensors: Record<string, number>;
  accessories: Record<string, number>;
}

export interface BundleLinePrices {
  originalTotal: number;
  saleTotal: number;
  isFree: boolean;
}

export interface BundleTotalsSummary {
  originalTotal: number;
  finalTotal: number;
  savingsTotal: number;
  monthlyInstallment: number;
  shippingOriginal: number;
  shippingFree: boolean;
}

export interface StepAccordionProps {
  stepNumber: number;
  totalSteps?: number;
  stepId: StepId;
  title: string;
  icon: React.ReactNode;
  selectedCount: number;
  isExpanded: boolean;
  onToggle: (stepId: StepId) => void;
  children: React.ReactNode;
}

export interface SensorsStepContentProps {
  quantities: Record<string, number>;
  onQuantityChange: (sensorId: string, nextQty: number) => void;
  onNextStep: () => void;
}

export interface ReviewPanelProps {
  config: SecurityConfigurationState;
  totals: BundleTotalsSummary;
  savedToastVisible: boolean;
  onCameraQtyChange: (cameraId: string, nextQty: number) => void;
  onSensorQtyChange: (sensorId: string, nextQty: number) => void;
  onAccessoryQtyChange: (accessoryId: string, nextQty: number) => void;
  onJumpToStep: (stepId: StepId) => void;
  onCheckout: () => void;
  onSaveForLater: () => void;
}

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (nextValue: number) => void;
  itemName: string;
  compact?: boolean;
}

export interface ProductModalProps {
  camera: CameraProduct | null;
  selectedColor: ColorFinish;
  currentQuantity: number;
  onClose: () => void;
  onAddToBundle: (cameraId: string) => void;
}

export interface PlanStepContentProps {
  selectedPlanId: string;
  onSelectPlan: (planId: string) => void;
  onNextStep: () => void;
}

export interface CheckoutModalProps {
  isOpen: boolean;
  config: SecurityConfigurationState;
  totals: BundleTotalsSummary;
  onClose: () => void;
}

export interface CameraCardProps {
  camera: CameraProduct;
  quantity: number;
  selectedColor: ColorFinish;
  isLastOddTabletCard?: boolean;
  onQuantityChange: (cameraId: string, nextQty: number) => void;
  onColorChange: (cameraId: string, nextColor: ColorFinish) => void;
  onLearnMore: (camera: CameraProduct) => void;
}
