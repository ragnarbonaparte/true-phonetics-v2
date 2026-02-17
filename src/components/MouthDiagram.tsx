"use client";

import type { Phoneme } from "@/lib/phonemeData";

interface MouthDiagramProps {
  phoneme: Phoneme;
  size?: number;
  animated?: boolean;
}

export default function MouthDiagram({ phoneme, size = 120, animated = false }: MouthDiagramProps) {
  const { mouthPosition } = phoneme;
  
  // Calculate mouth shape SVG parameters
  const getLipShape = () => {
    switch (mouthPosition.lips) {
      case "closed": return { upperY: 50, lowerY: 50, openness: 0, width: 60 };
      case "open": return { upperY: 38, lowerY: 62, openness: 24, width: 55 };
      case "rounded": return { upperY: 44, lowerY: 56, openness: 12, width: 40 };
      case "spread": return { upperY: 48, lowerY: 52, openness: 4, width: 70 };
      case "slightly-open": return { upperY: 46, lowerY: 54, openness: 8, width: 58 };
      default: return { upperY: 48, lowerY: 52, openness: 4, width: 58 };
    }
  };

  const getTongueShape = () => {
    switch (mouthPosition.tongue) {
      case "tip-up": return { x: 50, y: 52, curve: "up", visible: true };
      case "tip-down": return { x: 50, y: 58, curve: "down", visible: true };
      case "back": return { x: 45, y: 60, curve: "flat", visible: false };
      case "flat": return { x: 50, y: 58, curve: "flat", visible: true };
      case "curled": return { x: 50, y: 54, curve: "curled", visible: true };
      default: return { x: 50, y: 58, curve: "flat", visible: true };
    }
  };

  const lip = getLipShape();
  const tongue = getTongueShape();
  const viewBox = size;

  // Colors
  const skinColor = "#FDDCB5";
  const lipColor = mouthPosition.airflow === "voiced" ? "#e75480" : "#d4608a";
  const tongueColor = "#ff8c94";
  const teethColor = "#fff9ed";

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 100 100`}
      className={`${animated ? "transition-all duration-300" : ""}`}
    >
      {/* Face outline */}
      <ellipse cx="50" cy="50" rx="42" ry="46" fill={skinColor} stroke="#e8b99a" strokeWidth="1" />
      
      {/* Nose */}
      <ellipse cx="50" cy="35" rx="4" ry="3" fill="#e8b99a" />
      <circle cx="47" cy="37" r="1.5" fill="#c4927a" />
      <circle cx="53" cy="37" r="1.5" fill="#c4927a" />
      
      {/* Mouth area */}
      <g transform={`translate(0, 0)`}>
        {/* Inner mouth (when open) */}
        {lip.openness > 2 && (
          <ellipse
            cx="50"
            cy="50"
            rx={lip.width * 0.45}
            ry={lip.openness * 0.5}
            fill="#8B1A2B"
          />
        )}
        
        {/* Teeth */}
        {mouthPosition.teeth === "showing" || (lip.openness > 4) ? (
          <rect
            x={50 - lip.width * 0.35}
            y={48}
            width={lip.width * 0.7}
            height={4}
            rx="1"
            fill={teethColor}
            stroke="#ddd"
            strokeWidth="0.5"
          />
        ) : null}
        
        {/* Tongue */}
        {tongue.visible && lip.openness > 2 && (
          <ellipse
            cx={tongue.x}
            cy={tongue.y}
            rx="12"
            ry="7"
            fill={tongueColor}
            opacity="0.9"
          />
        )}
        
        {/* Tongue tip indicator */}
        {mouthPosition.tongue === "tip-up" && lip.openness > 0 && (
          <path
            d={`M 50 ${lip.upperY - 4} Q 47 ${lip.upperY - 8} 50 ${lip.upperY - 10} Q 53 ${lip.upperY - 8} 50 ${lip.upperY - 4}`}
            fill={tongueColor}
            opacity="0.8"
          />
        )}
        
        {/* Upper lip */}
        <path
          d={`M ${50 - lip.width * 0.5} 50
              Q ${50 - lip.width * 0.25} ${lip.upperY - 4} 50 ${lip.upperY - 2}
              Q ${50 + lip.width * 0.25} ${lip.upperY - 4} ${50 + lip.width * 0.5} 50`}
          fill={lipColor}
          opacity="0.9"
        />
        
        {/* Lower lip */}
        <path
          d={`M ${50 - lip.width * 0.5} 50
              Q ${50 - lip.width * 0.25} ${lip.lowerY + 4} 50 ${lip.lowerY + 3}
              Q ${50 + lip.width * 0.25} ${lip.lowerY + 4} ${50 + lip.width * 0.5} 50`}
          fill={lipColor}
          opacity="0.9"
        />
        
        {/* Upper teeth showing */}
        {mouthPosition.teeth === "showing" && (
          <g>
            <rect x={50 - lip.width * 0.33} y={lip.upperY - 1} width={lip.width * 0.66} height={3} rx="0.5" fill={teethColor} />
          </g>
        )}
      </g>
      
      {/* Airflow indicator */}
      {mouthPosition.airflow === "voiced" && (
        <g opacity="0.6">
          <text x="82" y="42" fontSize="8" fill="#a855f7" fontWeight="bold">♪</text>
          <text x="86" y="52" fontSize="6" fill="#a855f7">V</text>
        </g>
      )}
      {mouthPosition.airflow === "voiceless" && (
        <g opacity="0.5">
          <text x="83" y="45" fontSize="8" fill="#6b7280">💨</text>
        </g>
      )}

      {/* Label */}
      <text
        x="50"
        y="97"
        textAnchor="middle"
        fontSize="7"
        fill="#6b7280"
        fontFamily="sans-serif"
      >
        {mouthPosition.airflow === "voiced" ? "voiced" : "voiceless"}
      </text>
    </svg>
  );
}
