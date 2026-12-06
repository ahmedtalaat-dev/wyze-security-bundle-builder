import React from 'react';
import type { ColorFinish, ProductVisualId } from '../../types/security';

interface StepIconProps {
  className?: string;
}

export const CameraStepIcon: React.FC<StepIconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="6"
      y="3.5"
      width="16"
      height="16"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="14" cy="11.5" r="4" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="14" cy="11.5" r="1.4" fill="currentColor" />
    <path
      d="M11 19.5V22.5M17 19.5V22.5M8.5 23.5H19.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const PlanStepIcon: React.FC<StepIconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 3.5L5.5 7.2V13.4C5.5 18.8 9.1 23.6 14 25C18.9 23.6 22.5 18.8 22.5 13.4V7.2L14 3.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M14 6.5V22"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeOpacity="0.35"
    />
  </svg>
);

export const SensorStepIcon: React.FC<StepIconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="9.5"
      y="4"
      width="9"
      height="11"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="14" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M7.5 18.2C9.3 19.7 11.6 20.5 14 20.5C16.4 20.5 18.7 19.7 20.5 18.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M4.5 21.5C7.1 23.7 10.4 24.8 14 24.8C17.6 24.8 20.9 23.7 23.5 21.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const ProtectionStepIcon: React.FC<StepIconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="6"
      y="3.5"
      width="16"
      height="21"
      rx="2.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="10.2" cy="8.5" r="1.1" fill="currentColor" />
    <circle cx="14" cy="8.5" r="1.1" fill="currentColor" />
    <circle cx="17.8" cy="8.5" r="1.1" fill="currentColor" />
    <circle cx="10.2" cy="12.5" r="1.1" fill="currentColor" />
    <circle cx="14" cy="12.5" r="1.1" fill="currentColor" />
    <circle cx="17.8" cy="12.5" r="1.1" fill="currentColor" />
    <circle cx="10.2" cy="16.5" r="1.1" fill="currentColor" />
    <circle cx="14" cy="16.5" r="1.1" fill="currentColor" />
    <circle cx="17.8" cy="16.5" r="1.1" fill="currentColor" />
    <rect x="10.5" y="19.8" width="7" height="1.8" rx="0.9" fill="currentColor" />
  </svg>
);

export const SwatchMiniCameraIcon: React.FC<{ color: ColorFinish }> = ({ color }) => {
  const bodyFill =
    color === 'White' ? '#F6F7FA' : color === 'Grey' ? '#9AA0AC' : '#1F232B';
  const strokeColor = color === 'Black' ? '#111318' : '#A9B0BC';

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-3.5 h-3.5 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="2"
        width="10"
        height="10"
        rx="2"
        fill={bodyFill}
        stroke={strokeColor}
        strokeWidth="1"
      />
      <circle cx="8" cy="7" r="2.7" fill="#181A20" />
      <circle cx="8.6" cy="6.4" r="0.7" fill="#6E7787" />
      <path d="M5.5 12V14H10.5V12" stroke={strokeColor} strokeWidth="1" />
    </svg>
  );
};

export const ShippingBadgeIcon: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <div
    className={`${className} rounded-md bg-[#E6F7F1] flex items-center justify-center shrink-0 border border-[#D4EFE5]`}
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 text-[#128A6A]"
      aria-hidden="true"
    >
      <path
        d="M2 7H14V16H2V7Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 10H18.5L21 13V16H14V10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="6.5" cy="17.5" r="1.75" fill="white" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="17.5" r="1.75" fill="white" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0.5 10H4M1 12.5H3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  </div>
);

export const SatisfactionBadge: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20',
}) => {
  const teeth = 18;
  const cx = 50;
  const cy = 50;
  const outerR = 47;
  const innerR = 41.5;

  const points: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  const sealPath = `${points.join(' ')} Z`;

  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="100% Wyze satisfaction guarantee, 30-day worry-free"
    >
      <defs>
        <path id="topArc" d="M 21,50 A 29,29 0 1,1 79,50" />
        <path id="bottomArc" d="M 19,52 A 31,31 0 0,0 81,52" />
      </defs>
      <path d={sealPath} fill="#5034E5" />
      <circle
        cx="50"
        cy="50"
        r="37"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <text
        fill="rgba(255,255,255,0.88)"
        fontSize="5.6"
        fontWeight="600"
        letterSpacing="0.5"
      >
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          30-day worry-free
        </textPath>
      </text>
      <text
        fill="rgba(255,255,255,0.88)"
        fontSize="5.4"
        fontWeight="600"
        letterSpacing="0.5"
      >
        <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
          30-day worry-free
        </textPath>
      </text>
      <text
        x="50"
        y="44"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="800"
      >
        100%
      </text>
      <text
        x="50"
        y="55"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.2"
        fontWeight="700"
      >
        Wyze
      </text>
      <text
        x="50"
        y="63.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.4"
        fontWeight="600"
      >
        satisfaction
      </text>
      <text
        x="50"
        y="71.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.4"
        fontWeight="600"
      >
        guarantee
      </text>
    </svg>
  );
};

interface ProductVisualProps {
  visualId: ProductVisualId;
  color?: ColorFinish;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  visualId,
  color = 'White',
  className = 'w-24 h-24',
}) => {
  const shellMain =
    color === 'Black' ? '#252830' : color === 'Grey' ? '#9EA4B0' : '#F4F6FA';
  const shellShade =
    color === 'Black' ? '#17191F' : color === 'Grey' ? '#818896' : '#DCE1EA';
  const shellStroke =
    color === 'Black' ? '#14161B' : color === 'Grey' ? '#707785' : '#CFD5E0';

  switch (visualId) {
    case 'cam-v4':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="97" rx="30" ry="5.5" fill="#E3E6EE" />
          {/* Stand base */}
          <path
            d="M36 93L46 84H74L84 93H36Z"
            fill={shellShade}
            stroke={shellStroke}
            strokeWidth="1.3"
          />
          <rect
            x="53"
            y="72"
            width="14"
            height="14"
            rx="2"
            fill={shellShade}
            stroke={shellStroke}
            strokeWidth="1.2"
          />
          {/* Cube camera body */}
          <rect
            x="34"
            y="22"
            width="52"
            height="52"
            rx="10"
            fill={shellMain}
            stroke={shellStroke}
            strokeWidth="1.5"
          />
          {/* Side depth bevel */}
          <rect x="38" y="26" width="44" height="44" rx="8" fill="#181A20" />
          {/* Lens ring */}
          <circle cx="60" cy="48" r="14" fill="#0D0F14" stroke="#303542" strokeWidth="2" />
          <circle cx="60" cy="48" r="8.5" fill="#171E2C" />
          <circle cx="60" cy="48" r="4.5" fill="#090C12" />
          <circle cx="63" cy="45" r="2" fill="rgba(255,255,255,0.45)" />
          {/* Status LED */}
          <circle cx="60" cy="30" r="1.7" fill="#3B82F6" />
          {/* Spotlight bar */}
          <rect x="49" y="64" width="22" height="3" rx="1.5" fill="#D5DBE5" opacity="0.7" />
        </svg>
      );

    case 'cam-pan-v3':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-hidden="true">
          <ellipse cx="62" cy="98" rx="30" ry="5" fill="#E3E6EE" />
          {/* Curved 360 arrows */}
          <path
            d="M32 82C26 85 27 90 36 92"
            stroke="#5C6270"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="2 2"
          />
          <path
            d="M88 82C94 85 93 90 84 92"
            stroke="#5C6270"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="2 2"
          />
          {/* Pan cylinder base */}
          <rect
            x="40"
            y="74"
            width="44"
            height="19"
            rx="4"
            fill={shellMain}
            stroke={shellStroke}
            strokeWidth="1.4"
          />
          <rect x="40" y="71" width="44" height="6" rx="2" fill={shellShade} />
          {/* Tilt neck */}
          <rect
            x="55"
            y="58"
            width="14"
            height="14"
            fill={shellShade}
            stroke={shellStroke}
            strokeWidth="1.2"
          />
          {/* Head cube */}
          <rect
            x="38"
            y="18"
            width="48"
            height="43"
            rx="8"
            fill={shellMain}
            stroke={shellStroke}
            strokeWidth="1.5"
          />
          {/* Front visor */}
          <rect x="46" y="24" width="32" height="27" rx="5" fill="#171920" />
          <circle cx="62" cy="37" r="9.5" fill="#0B0D12" stroke="#2D323E" strokeWidth="1.5" />
          <circle cx="62" cy="37" r="4.5" fill="#182235" />
          <circle cx="64.5" cy="34.5" r="1.6" fill="rgba(255,255,255,0.45)" />
          {/* 180 tilt arc */}
          <path
            d="M27 32C25 22 31 15 39 14"
            stroke="#5C6270"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cam-floodlight-v2':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="28" ry="5" fill="#E3E6EE" />
          {/* Mounting backplate */}
          <circle
            cx="60"
            cy="56"
            r="23"
            fill={shellMain}
            stroke={shellStroke}
            strokeWidth="1.5"
          />
          <circle cx="60" cy="56" r="17" fill={shellShade} opacity="0.45" />
          {/* Left LED floodlight wing */}
          <g transform="rotate(-18 32 38)">
            <rect
              x="14"
              y="22"
              width="36"
              height="26"
              rx="6"
              fill={shellMain}
              stroke={shellStroke}
              strokeWidth="1.4"
            />
            <rect x="18" y="26" width="28" height="18" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
          </g>
          {/* Right LED floodlight wing */}
          <g transform="rotate(18 88 38)">
            <rect
              x="70"
              y="22"
              width="36"
              height="26"
              rx="6"
              fill={shellMain}
              stroke={shellStroke}
              strokeWidth="1.4"
            />
            <rect x="74" y="26" width="28" height="18" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
          </g>
          {/* Center camera cube */}
          <rect
            x="47"
            y="53"
            width="26"
            height="27"
            rx="6"
            fill={shellMain}
            stroke={shellStroke}
            strokeWidth="1.4"
          />
          <rect x="51" y="57" width="18" height="18" rx="4" fill="#181A20" />
          <circle cx="60" cy="66" r="5.5" fill="#0B0D12" />
          <circle cx="61.5" cy="64.5" r="1.4" fill="rgba(255,255,255,0.45)" />
        </svg>
      );

    case 'duo-cam-doorbell':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="98" rx="34" ry="4.5" fill="#E3E6EE" />
          {/* Subtle teal motion arcs */}
          <path
            d="M28 32C24 38 24 46 28 52"
            stroke="#10B981"
            strokeWidth="1.3"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M28 70C24 75 24 81 28 86"
            stroke="#10B981"
            strokeWidth="1.3"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          {/* Doorbell main vertical housing */}
          <rect
            x="35"
            y="14"
            width="32"
            height="79"
            rx="6"
            fill="#1D2027"
            stroke="#111318"
            strokeWidth="1.5"
          />
          {/* Top lens */}
          <circle cx="51" cy="34" r="9" fill="#0E1015" stroke="#303642" strokeWidth="1.5" />
          <circle cx="51" cy="34" r="4.5" fill="#182235" />
          <circle cx="52.8" cy="32.2" r="1.3" fill="rgba(255,255,255,0.45)" />
          {/* Bottom package lens + glowing ring */}
          <circle cx="51" cy="72" r="10.5" fill="#101218" stroke="#5B42F3" strokeWidth="1.8" />
          <circle cx="51" cy="72" r="5" fill="#1B2230" />
          {/* Indoor chime module */}
          <rect
            x="72"
            y="45"
            width="23"
            height="48"
            rx="4"
            fill="#262A33"
            stroke="#14171D"
            strokeWidth="1.4"
          />
          <line x1="77" y1="54" x2="90" y2="54" stroke="#3D4350" strokeWidth="1.4" />
          <line x1="77" y1="59" x2="90" y2="59" stroke="#3D4350" strokeWidth="1.4" />
          <line x1="77" y1="64" x2="90" y2="64" stroke="#3D4350" strokeWidth="1.4" />
        </svg>
      );

    case 'battery-cam-pro':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="28" ry="5" fill="#E3E6EE" />
          {/* Angled white/black enclosure */}
          <g transform="rotate(-10 60 52)">
            <rect
              x="40"
              y="22"
              width="42"
              height="60"
              rx="10"
              fill={shellMain}
              stroke={shellStroke}
              strokeWidth="1.5"
            />
            <rect x="44" y="27" width="28" height="49" rx="7" fill="#181A20" />
            <circle cx="58" cy="43" r="8.5" fill="#0B0D12" stroke="#303642" strokeWidth="1.5" />
            <circle cx="58" cy="43" r="4" fill="#1A2436" />
            <circle cx="60" cy="41" r="1.4" fill="rgba(255,255,255,0.45)" />
            <rect x="52" y="58" width="12" height="8" rx="3" fill="#2A2F3A" />
          </g>
        </svg>
      );

    case 'motion-sensor':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="86" rx="22" ry="4" fill="#E3E6EE" />
          <rect
            x="24"
            y="18"
            width="52"
            height="62"
            rx="10"
            fill="#F6F7FA"
            stroke="#CFD5E0"
            strokeWidth="1.5"
          />
          <rect x="33" y="28" width="34" height="32" rx="14" fill="#FFFFFF" stroke="#E0E5EE" />
          <circle cx="50" cy="69" r="2" fill="#CBD2DF" />
        </svg>
      );

    case 'sense-hub':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="85" rx="28" ry="4.5" fill="#E3E6EE" />
          {/* Two antennas */}
          <rect x="30" y="18" width="4" height="34" rx="2" fill="#E2E6EF" stroke="#C5CCD9" />
          <rect x="66" y="18" width="4" height="34" rx="2" fill="#E2E6EF" stroke="#C5CCD9" />
          {/* Flat square hub body */}
          <path
            d="M22 52L34 42H66L78 52V74C78 76.2 76.2 78 74 78H26C23.8 78 22 76.2 22 74V52Z"
            fill="#F6F7FA"
            stroke="#C9D0DD"
            strokeWidth="1.5"
          />
          <line x1="22" y1="54" x2="78" y2="54" stroke="#DCE1EB" strokeWidth="1.2" />
          <circle cx="44" cy="65" r="1.8" fill="#6366F1" />
          <circle cx="50" cy="65" r="1.8" fill="#CBD2DF" />
          <circle cx="56" cy="65" r="1.8" fill="#CBD2DF" />
        </svg>
      );

    case 'entry-sensor':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="86" rx="22" ry="4" fill="#E3E6EE" />
          <rect
            x="28"
            y="20"
            width="24"
            height="58"
            rx="6"
            fill="#F6F7FA"
            stroke="#CFD5E0"
            strokeWidth="1.5"
          />
          <rect
            x="56"
            y="30"
            width="14"
            height="38"
            rx="4"
            fill="#FFFFFF"
            stroke="#CFD5E0"
            strokeWidth="1.5"
          />
          <circle cx="40" cy="31" r="1.8" fill="#9AA0AC" />
        </svg>
      );

    case 'climate-sensor':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="86" rx="22" ry="4" fill="#E3E6EE" />
          <rect
            x="26"
            y="24"
            width="48"
            height="54"
            rx="16"
            fill="#F6F7FA"
            stroke="#CFD5E0"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="51" r="12" fill="#FFFFFF" stroke="#E2E7F0" strokeWidth="1.2" />
          <path d="M50 44V55" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="56" r="2.8" fill="#6366F1" />
        </svg>
      );

    case 'microsd-256':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="86" rx="22" ry="4" fill="#E3E6EE" />
          <path
            d="M27 20H63L73 30V78C73 80.2 71.2 82 69 82H27C24.8 82 23 80.2 23 78V24C23 21.8 24.8 20 27 20Z"
            fill="#1D2026"
            stroke="#111318"
            strokeWidth="1.5"
          />
          <rect x="29" y="34" width="38" height="38" rx="3" fill="#2A2E37" />
          <text x="48" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">
            WYZE
          </text>
          <text x="48" y="61" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" fontWeight="800">
            256GB
          </text>
        </svg>
      );

    case 'sense-keypad':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="87" rx="22" ry="4" fill="#E3E6EE" />
          <rect
            x="26"
            y="14"
            width="48"
            height="68"
            rx="7"
            fill="#F6F7FA"
            stroke="#CFD5E0"
            strokeWidth="1.5"
          />
          <rect x="34" y="23" width="32" height="9" rx="2" fill="#232730" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={35 + c * 11}
                y={38 + r * 10}
                width="8"
                height="6.5"
                rx="1.5"
                fill="#FFFFFF"
                stroke="#D4DBE6"
              />
            ))
          )}
        </svg>
      );

    case 'alarm-siren':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <ellipse cx="50" cy="86" rx="22" ry="4" fill="#E3E6EE" />
          <circle
            cx="50"
            cy="50"
            r="26"
            fill="#F6F7FA"
            stroke="#CFD5E0"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="16" fill="#FFFFFF" stroke="#E0E5EE" strokeWidth="1.4" />
          <circle cx="50" cy="50" r="7" fill="#5034E5" fillOpacity="0.18" stroke="#5034E5" />
        </svg>
      );
  }
};
