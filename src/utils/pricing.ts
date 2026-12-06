import {
  ACCESSORY_PRODUCTS,
  CAMERA_PRODUCTS,
  MONITORING_PLANS,
  SENSOR_PRODUCTS,
} from "../data/catalog";
import type {
  BundleLinePrices,
  BundleTotalsSummary,
  CameraProduct,
  SecurityConfigurationState,
} from "../types/security";

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function getCameraLinePrices(
  camera: CameraProduct,
  quantity: number,
): BundleLinePrices {
  if (quantity <= 0) {
    return { originalTotal: 0, saleTotal: 0, isFree: false };
  }

  const useMultiUnit =
    quantity >= 2 &&
    camera.multiUnitOriginalPrice !== undefined &&
    camera.multiUnitSalePrice !== undefined;

  const origUnit = useMultiUnit
    ? camera.multiUnitOriginalPrice!
    : camera.originalPrice;
  const saleUnit = useMultiUnit ? camera.multiUnitSalePrice! : camera.salePrice;

  return {
    originalTotal: Number((origUnit * quantity).toFixed(2)),
    saleTotal: Number((saleUnit * quantity).toFixed(2)),
    isFree: saleUnit === 0,
  };
}

export function getSensorLinePrices(
  sensorId: string,
  quantity: number,
): BundleLinePrices {
  const sensor = SENSOR_PRODUCTS.find((item) => item.id === sensorId);
  if (!sensor || quantity <= 0) {
    return { originalTotal: 0, saleTotal: 0, isFree: false };
  }

  const originalTotal = Number((sensor.originalPrice * quantity).toFixed(2));
  if (sensor.isFreeWithBundle) {
    const paidUnits = Math.max(0, quantity - 1);
    const saleTotal = Number((sensor.originalPrice * paidUnits).toFixed(2));
    return {
      originalTotal,
      saleTotal,
      isFree: saleTotal === 0,
    };
  }

  const saleTotal = Number((sensor.salePrice * quantity).toFixed(2));
  return {
    originalTotal,
    saleTotal,
    isFree: saleTotal === 0,
  };
}

export function getAccessoryLinePrices(
  accessoryId: string,
  quantity: number,
): BundleLinePrices {
  const accessory = ACCESSORY_PRODUCTS.find((item) => item.id === accessoryId);
  if (!accessory || quantity <= 0) {
    return { originalTotal: 0, saleTotal: 0, isFree: false };
  }

  return {
    originalTotal: Number((accessory.originalPrice * quantity).toFixed(2)),
    saleTotal: Number((accessory.salePrice * quantity).toFixed(2)),
    isFree: accessory.salePrice === 0,
  };
}

export function calculateBundleTotals(
  config: SecurityConfigurationState,
): BundleTotalsSummary {
  let originalTotal = 0;
  let finalTotal = 0;

  for (const cam of CAMERA_PRODUCTS) {
    const qty = config.cameras[cam.id]?.quantity ?? 0;
    const prices = getCameraLinePrices(cam, qty);
    originalTotal += prices.originalTotal;
    finalTotal += prices.saleTotal;
  }

  for (const sensor of SENSOR_PRODUCTS) {
    const qty = config.sensors[sensor.id] ?? 0;
    const prices = getSensorLinePrices(sensor.id, qty);
    originalTotal += prices.originalTotal;
    finalTotal += prices.saleTotal;
  }

  for (const acc of ACCESSORY_PRODUCTS) {
    const qty = config.accessories[acc.id] ?? 0;
    const prices = getAccessoryLinePrices(acc.id, qty);
    originalTotal += prices.originalTotal;
    finalTotal += prices.saleTotal;
  }

  const selectedPlan = MONITORING_PLANS.find((p) => p.id === config.planId);
  if (selectedPlan) {
    originalTotal += selectedPlan.originalMonthlyPrice;
    finalTotal += selectedPlan.saleMonthlyPrice;
  }

  const roundedOriginal = Number(originalTotal.toFixed(2));
  const roundedFinal = Number(finalTotal.toFixed(2));
  const savingsTotal = Number(
    Math.max(0, roundedOriginal - roundedFinal).toFixed(2),
  );
  const monthlyInstallment =
    roundedFinal <= 0
      ? 0
      : Number(((roundedFinal * 19.19) / 187.89).toFixed(2));

  return {
    originalTotal: roundedOriginal,
    finalTotal: roundedFinal,
    savingsTotal,
    monthlyInstallment,
    shippingOriginal: 5.99,
    shippingFree: true,
  };
}
