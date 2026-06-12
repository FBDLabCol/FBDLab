import React, { useState } from 'react';
import type { Province } from '../types';
import { provinces } from '../data/provinces';
import { ZoomIn, ZoomOut, RotateCcw, Compass, Anchor, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface InteractiveMapProps {
  conqueredProvinces: string[];
  activeSeason: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  conqueredProvinces,
  activeSeason,
}) => {
  const [selectedProvince, setSelectedProvince] = useState<Province | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [startPan, setStartPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.8));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsPanning(true);
    setStartPan({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isPanning) return;
    setPan({
      x: e.clientX - startPan.x,
      y: e.clientY - startPan.y,
    });
  };

  const handleMouseUp = () => setIsPanning(false);

  // Determine owner color
  const getProvinceColors = (province: Province) => {
    const isConquered = conqueredProvinces.includes(province.id);
    const isOriginalOttoman = province.baseOwner === 'Ottoman';

    if (isConquered || isOriginalOttoman) {
      // Ottoman territory (Red and Gold)
      return {
        fill: 'rgba(200, 16, 46, 0.75)',
        stroke: '#D4A843',
        strokeWidth: '2.5',
        filter: 'drop-shadow(0px 0px 4px rgba(212, 168, 67, 0.3))',
      };
    } else if (province.baseOwner === 'Hostile') {
      // Hostile territory (Dark Charcoal/Crimson tint)
      return {
        fill: 'rgba(30, 25, 25, 0.9)',
        stroke: '#A00D25',
        strokeWidth: '1.5',
        filter: 'none',
      };
    } else {
      // Neutral (Sepia Parchment)
      return {
        fill: 'rgba(140, 120, 83, 0.45)',
        stroke: '#4A3B32',
        strokeWidth: '1.5',
        filter: 'none',
      };
    }
  };

  // Trade Route Connections between centers of provinces
  const tradeRoutes = [
    { from: 'cairo', to: 'syria', active: conqueredProvinces.includes('egypt') && conqueredProvinces.includes('syria') },
    { from: 'syria', to: 'anatolia', active: conqueredProvinces.includes('syria') && conqueredProvinces.includes('anatolia') },
    { from: 'anatolia', to: 'constantinople', active: conqueredProvinces.includes('anatolia') && conqueredProvinces.includes('constantinople') },
    { from: 'constantinople', to: 'thrace', active: conqueredProvinces.includes('constantinople') && conqueredProvinces.includes('thrace') },
    { from: 'thrace', to: 'belgrade', active: conqueredProvinces.includes('thrace') && conqueredProvinces.includes('belgrade') },
    { from: 'belgrade', to: 'hungary', active: conqueredProvinces.includes('belgrade') && conqueredProvinces.includes('hungary') },
    { from: 'hungary', to: 'vienna', active: conqueredProvinces.includes('hungary') && conqueredProvinces.includes('vienna') },
    { from: 'constantinople', to: 'crimea', active: conqueredProvinces.includes('constantinople') && conqueredProvinces.includes('crimea') },
    { from: 'greece', to: 'tripoli', active: conqueredProvinces.includes('greece') && conqueredProvinces.includes('tripoli') },
  ];

  return (
    <div className="flex flex-col h-full ornate-border bg-ottoman-dark rounded-md overflow-hidden" style={{ borderColor: '#D4A843' }}>
      {/* Map Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-ottoman-black border-b border-ottoman-gold text-ottoman-cream">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-ottoman-gold animate-pulse" />
          <span className="font-display font-semibold tracking-wider text-sm md:text-base">
            IMPERIAL CARTOGRAPHIC SCROLL ({activeSeason})
          </span>
        </div>
        <div className="flex gap-1 md:gap-2">
          <button
            onClick={handleZoomIn}
            className="p-1 text-xs bg-ottoman-dark hover:bg-imperial-red text-ottoman-gold hover:text-white border border-ottoman-gold/50 rounded transition"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-1 text-xs bg-ottoman-dark hover:bg-imperial-red text-ottoman-gold hover:text-white border border-ottoman-gold/50 rounded transition"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            className="p-1 text-xs bg-ottoman-dark hover:bg-imperial-red text-ottoman-gold hover:text-white border border-ottoman-gold/50 rounded transition"
            title="Reset Map"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Map Canvas */}
      <div className="relative flex-1 bg-[#161412] bg-[radial-gradient(#2c221a_1px,transparent_1px)] [background-size:16px_16px] overflow-hidden cursor-grab active:cursor-grabbing select-none h-[320px] md:h-[450px]">
        {/* Sea background aesthetics / Decorative wind rose */}
        <div className="absolute right-6 bottom-6 opacity-20 pointer-events-none flex flex-col items-center">
          <Compass className="w-24 h-24 text-ottoman-gold rotate-12" />
          <span className="font-display text-xs text-ottoman-gold mt-1">DERSAADET CHART</span>
        </div>
        <div className="absolute left-10 top-24 opacity-15 pointer-events-none flex items-center gap-1">
          <Anchor className="w-5 h-5 text-ottoman-gold" />
          <span className="font-serif italic text-xs text-ottoman-gold">Mare Internum (Mediterranean)</span>
        </div>
        <div className="absolute right-40 top-12 opacity-15 pointer-events-none">
          <span className="font-serif italic text-xs text-ottoman-gold">Pontus Euxinus (Black Sea)</span>
        </div>

        <svg
          className="w-full h-full"
          viewBox="0 0 800 500"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {/* Draw Trade Routes (Lines behind provinces) */}
            {tradeRoutes.map((route, idx) => {
              const pFrom = provinces.find((p) => p.id === route.from);
              const pTo = provinces.find((p) => p.id === route.to);
              if (!pFrom || !pTo) return null;

              return (
                <g key={`route-${idx}`}>
                  <line
                    x1={pFrom.centerX}
                    y1={pFrom.centerY}
                    x2={pTo.centerX}
                    y2={pTo.centerY}
                    stroke={route.active ? '#D4A843' : '#4a3b32'}
                    strokeWidth={route.active ? 2.5 : 1}
                    strokeDasharray={route.active ? 'none' : '5,5'}
                    className={route.active ? 'animate-[pulse_2s_infinite]' : ''}
                    opacity={route.active ? 0.9 : 0.4}
                  />
                  {route.active && (
                    <circle
                      cx={(pFrom.centerX + pTo.centerX) / 2}
                      cy={(pFrom.centerY + pTo.centerY) / 2}
                      r={3}
                      fill="#D4A843"
                      className="animate-ping"
                    />
                  )}
                </g>
              );
            })}

            {/* Render Province Shapes */}
            {provinces.map((province) => {
              const styles = getProvinceColors(province);
              const isSelected = selectedProvince?.id === province.id;
              const isConquered = conqueredProvinces.includes(province.id) || province.baseOwner === 'Ottoman';

              return (
                <g
                  key={province.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProvince(province);
                  }}
                  className="cursor-pointer group"
                >
                  {/* Outer Glow for Selected Province */}
                  <path
                    d={province.svgPath}
                    fill="none"
                    stroke={isSelected ? '#F4EAD4' : 'transparent'}
                    strokeWidth={isSelected ? '6' : '0'}
                    className="transition-all duration-300"
                    opacity={0.8}
                  />

                  {/* Base Province Shape */}
                  <path
                    d={province.svgPath}
                    fill={styles.fill}
                    stroke={isSelected ? '#F4EAD4' : styles.stroke}
                    strokeWidth={isSelected ? '3' : styles.strokeWidth}
                    className="transition-all duration-200 group-hover:brightness-125 group-hover:saturate-120"
                    style={{ filter: styles.filter }}
                  />

                  {/* Province Flag Icon / Anchor */}
                  {province.tradeRoute && (
                    <circle
                      cx={province.centerX - 12}
                      cy={province.centerY + 12}
                      r="4"
                      fill={isConquered ? '#D4A843' : '#8c7853'}
                      stroke="#121212"
                      strokeWidth="1"
                    />
                  )}

                  {/* Province Labels (Only when zoom is reasonably large or always) */}
                  <rect
                    x={province.centerX - 35}
                    y={province.centerY - 9}
                    width="70"
                    height="18"
                    rx="3"
                    fill="rgba(18, 18, 18, 0.75)"
                    stroke={isConquered ? '#D4A843' : 'rgba(140, 120, 83, 0.5)'}
                    strokeWidth="0.5"
                    pointerEvents="none"
                  />
                  <text
                    x={province.centerX}
                    y={province.centerY + 3}
                    textAnchor="middle"
                    fill={isConquered ? '#F4EAD4' : '#8c7853'}
                    fontSize="7"
                    fontFamily="Cinzel, serif"
                    fontWeight={isConquered ? 'bold' : 'normal'}
                    className="select-none transition-colors pointer-events-none"
                  >
                    {province.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Dynamic Province Info Overlay Panel */}
        {selectedProvince && (
          <div className="absolute bottom-2 left-2 right-2 md:left-4 md:right-auto md:w-[320px] p-3 md:p-4 bg-ottoman-black/95 border border-ottoman-gold text-ottoman-cream rounded shadow-2xl animate-fermanFlip z-10 max-h-[160px] md:max-h-none overflow-y-auto">
            <div className="flex justify-between items-start border-b border-ottoman-gold/30 pb-1 mb-2">
              <div>
                <h4 className="font-display font-bold text-sm md:text-base text-ottoman-gold">
                  {selectedProvince.name}
                </h4>
                <p className="text-[10px] tracking-wide text-gray-400 uppercase">
                  Region: {selectedProvince.region}
                </p>
              </div>
              <button
                onClick={() => setSelectedProvince(null)}
                className="text-gray-400 hover:text-ottoman-gold text-sm font-semibold p-1"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed mb-2">
              {selectedProvince.description}
            </p>
            <div className="flex flex-wrap gap-2 text-[10px]">
              <span className={`flex items-center gap-1 px-2 py-0.5 rounded border ${
                conqueredProvinces.includes(selectedProvince.id) || selectedProvince.baseOwner === 'Ottoman'
                  ? 'bg-imperial-red/20 border-imperial-red text-red-200'
                  : 'bg-gray-800/50 border-gray-700 text-gray-400'
              }`}>
                {conqueredProvinces.includes(selectedProvince.id) || selectedProvince.baseOwner === 'Ottoman' ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-ottoman-gold" />
                    Ottoman Sovereignty
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-3 h-3 text-red-400" />
                    Not Under Rule
                  </>
                )}
              </span>
              {selectedProvince.tradeRoute && (
                <span className="bg-ottoman-gold/10 border border-ottoman-gold/40 text-ottoman-gold px-2 py-0.5 rounded flex items-center gap-0.5">
                  ★ Active Trade Route Node
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map Legend */}
      <div className="flex flex-wrap gap-3 md:gap-4 justify-center items-center px-4 py-2 bg-ottoman-black text-[11px] border-t border-ottoman-gold/40">
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 bg-imperial-red border border-ottoman-gold rounded" />
          <span className="text-gray-300">Imperial Vilayet (Held)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 bg-gray-900 border border-imperial-red rounded" />
          <span className="text-gray-300">Hostile Powers</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 bg-[#4e4337] border border-[#4a3b32] rounded" />
          <span className="text-gray-300">Unconquered Beylik/Neutral</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-0.5 w-6 border-t-2 border-dashed border-ottoman-gold/50" />
          <span className="text-gray-300">Active Trade Lanes</span>
        </div>
      </div>
    </div>
  );
};
