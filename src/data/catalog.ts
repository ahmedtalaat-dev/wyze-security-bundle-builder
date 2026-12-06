import type {
  AccessoryProduct,
  CameraProduct,
  MonitoringPlan,
  SecurityConfigurationState,
  SensorProduct,
} from "../types/security";

export const CAMERA_PRODUCTS: CameraProduct[] = [
  {
    id: "wyze-cam-v4",
    visualId: "cam-v4",
    name: "Wyze Cam v4",
    description: "The clearest Wyze Cam ever made.",
    badgeText: "Save 22%",
    colors: ["White", "Grey", "Black"],
    defaultColor: "White",
    originalPrice: 35.98,
    salePrice: 27.98,
    specs: {
      resolution: "2.5K QHD (2560 × 1440)",
      fieldOfView: "115.8° wide-angle lens",
      weatherRating: "IP65 Indoor/Outdoor",
      highlights: [
        "Enhanced Color Night Vision with motion-activated spotlight",
        "Built-in 99dB siren and crisp two-way audio",
        "Wi-Fi 6 support and Bluetooth setup",
      ],
    },
  },
  {
    id: "wyze-cam-pan-v3",
    visualId: "cam-pan-v3",
    name: "Wyze Cam Pan v3",
    description: "360° pan and 180° tilt security camera.",
    badgeText: "Save 12%",
    colors: ["White", "Black"],
    defaultColor: "White",
    originalPrice: 39.98,
    salePrice: 34.98,
    multiUnitOriginalPrice: 28.99,
    multiUnitSalePrice: 23.99,
    specs: {
      resolution: "1080p Full HD at 20 fps",
      fieldOfView: "360° horizontal pan, 180° vertical tilt",
      weatherRating: "IP65 Indoor/Outdoor",
      highlights: [
        "Automated motion tracking follows moving subjects smoothly",
        "Whisper-quiet motor with 4 customizable patrol waypoints",
        "Privacy mode tilts lens downward at a single tap",
      ],
    },
  },
  {
    id: "wyze-cam-floodlight-v2",
    visualId: "cam-floodlight-v2",
    name: "Wyze Cam Floodlight v2",
    description:
      "2K floodlight camera with a 160° wide-angle view for your garage.",
    badgeText: "Save 22%",
    colors: ["White", "Black"],
    defaultColor: "White",
    originalPrice: 89.98,
    salePrice: 69.98,
    specs: {
      resolution: "2K HD with 160° ultra-wide view",
      fieldOfView: "270° customizable PIR motion detection",
      weatherRating: "IP65 Weather-resistant hardwired",
      highlights: [
        "2,800-lumen dimmable LED floodlights with ambient dusk-to-dawn mode",
        "105dB remote-triggered security siren",
        "24/7 continuous local MicroSD recording support",
      ],
    },
  },
  {
    id: "wyze-duo-cam-doorbell",
    visualId: "duo-cam-doorbell",
    name: "Wyze Duo Cam Doorbell",
    description: "Two cameras. Two views. Double the porch protection.",
    colors: [],
    defaultColor: "Black",
    originalPrice: 69.98,
    salePrice: 69.98,
    specs: {
      resolution: "2K Front Cam + 1080p Downward Package Cam",
      fieldOfView: "Dual head-to-toe porch & doormat coverage",
      weatherRating: "IP65 Battery or Hardwired",
      highlights: [
        "Simultaneous dual-camera live view on one screen",
        "Includes wireless indoor chime with selectable tones",
        "Removable rechargeable battery or existing doorbell wiring",
      ],
    },
  },
  {
    id: "wyze-battery-cam-pro",
    visualId: "battery-cam-pro",
    name: "Wyze Battery Cam Pro",
    description:
      "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.",
    colors: ["White", "Black"],
    defaultColor: "White",
    originalPrice: 89.98,
    salePrice: 89.98,
    specs: {
      resolution: "2.5K HDR with Color Night Vision",
      fieldOfView: "134° diagonal with radar + PIR detection",
      weatherRating: "IP65 Wire-Free Outdoor",
      highlights: [
        "Up to 6 months of battery life per removable pack",
        "Integrated spotlight & siren for instant deterrence",
        "Dual-band Wi-Fi and optional solar panel charging",
      ],
    },
  },
];

export const MONITORING_PLANS: MonitoringPlan[] = [
  {
    id: "cam-unlimited",
    namePrefix: "Cam",
    nameAccent: "Unlimited",
    description:
      "Protect every camera in your home with unlimited cloud video recording and smart AI alerts.",
    badgeText: "Save 23%",
    originalMonthlyPrice: 12.99,
    saleMonthlyPrice: 9.99,
    features: [
      "Covers up to 99 Wyze cameras on one account",
      "14-day cloud event video storage with zero cooldown",
      "Person, Package, Vehicle & Pet AI detection",
    ],
  },
  {
    id: "cam-plus",
    namePrefix: "Cam",
    nameAccent: "Plus",
    description:
      "Essential cloud recording and AI notifications for a single Wyze camera.",
    originalMonthlyPrice: 2.99,
    saleMonthlyPrice: 2.99,
    features: [
      "Full-length motion-triggered cloud recordings",
      "Smart AI alerts for people, packages, and pets",
      "2×/4× video playback speeds",
    ],
  },
  {
    id: "self-monitored",
    namePrefix: "Self-Monitored",
    nameAccent: "Basic",
    description:
      "Live camera viewing and instant motion push alerts with no monthly subscription.",
    originalMonthlyPrice: 0,
    saleMonthlyPrice: 0,
    features: [
      "Live HD streaming from the Wyze app",
      "Local MicroSD recording (card sold separately)",
      "Upgrade or cancel anytime",
    ],
  },
];

export const SENSOR_PRODUCTS: SensorProduct[] = [
  {
    id: "wyze-sense-motion",
    visualId: "motion-sensor",
    name: "Wyze Sense Motion Sensor",
    description:
      "Detects movement up to 25 ft away with smart pet-friendly filtering.",
    originalPrice: 29.99,
    salePrice: 29.99,
  },
  {
    id: "wyze-sense-hub",
    visualId: "sense-hub",
    name: "Wyze Sense Hub (Required)",
    description:
      "Connects up to 100 sensors with built-in siren and 10-hour battery backup.",
    badgeText: "FREE in bundle",
    originalPrice: 29.92,
    salePrice: 0,
    isFreeWithBundle: true,
    isRequired: true,
  },
  {
    id: "wyze-sense-entry",
    visualId: "entry-sensor",
    name: "Wyze Sense Entry Sensor (2-Pack)",
    description:
      "Real-time open and close alerts for doors, windows, and safes.",
    originalPrice: 19.98,
    salePrice: 19.98,
  },
  {
    id: "wyze-sense-climate",
    visualId: "climate-sensor",
    name: "Wyze Sense Climate Sensor",
    description:
      "Monitors indoor temperature and humidity thresholds around the clock.",
    originalPrice: 14.99,
    salePrice: 14.99,
  },
];

export const ACCESSORY_PRODUCTS: AccessoryProduct[] = [
  {
    id: "wyze-microsd-256",
    visualId: "microsd-256",
    name: "Wyze MicroSD Card (256GB)",
    description:
      "High-endurance card for continuous 24/7 local recording on your cameras.",
    originalPrice: 20.98,
    salePrice: 20.98,
  },
  {
    id: "wyze-sense-keypad",
    visualId: "sense-keypad",
    name: "Wyze Sense Keypad",
    description:
      "Mount by your entryway to arm and disarm your security system with a PIN.",
    originalPrice: 24.98,
    salePrice: 24.98,
  },
  {
    id: "wyze-alarm-siren",
    visualId: "alarm-siren",
    name: "Wyze Smart Alarm Siren",
    description:
      "105dB indoor/outdoor siren that syncs with your sensors and cameras.",
    originalPrice: 29.98,
    salePrice: 29.98,
  },
];

export const INITIAL_CONFIGURATION: SecurityConfigurationState = {
  cameras: {
    "wyze-cam-v4": { quantity: 1, color: "White" },
    "wyze-cam-pan-v3": { quantity: 2, color: "White" },
    "wyze-cam-floodlight-v2": { quantity: 0, color: "White" },
    "wyze-duo-cam-doorbell": { quantity: 0, color: "Black" },
    "wyze-battery-cam-pro": { quantity: 0, color: "White" },
  },
  planId: "cam-unlimited",
  sensors: {
    "wyze-sense-motion": 2,
    "wyze-sense-hub": 1,
    "wyze-sense-entry": 0,
    "wyze-sense-climate": 0,
  },
  accessories: {
    "wyze-microsd-256": 2,
    "wyze-sense-keypad": 0,
    "wyze-alarm-siren": 0,
  },
};
