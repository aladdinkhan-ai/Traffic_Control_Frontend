import { motion } from "framer-motion";
import type { RoadState } from "./types";

export function Intersection({ roads, activeRoadIndex, compact = false }: { roads: RoadState[]; activeRoadIndex: number; compact?: boolean }) {
  const active = roads[activeRoadIndex];
  const cars = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 500 500" width="500" height="500" className={compact ? "h-full w-full" : "h-auto w-full max-w-[500px]"} role="img" aria-label={`Live intersection, ${active.name} road has green signal`}>
      <defs>
        <radialGradient id="centerGlow"><stop stopColor="var(--primary)" stopOpacity=".4"/><stop offset="1" stopColor="var(--primary)" stopOpacity="0"/></radialGradient>
        <filter id="signalGlow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="500" height="500" rx="18" fill="var(--surface)" />
      {[35, 365].map((x) => [35, 365].map((y) => <g key={`${x}-${y}`}><rect x={x} y={y} width="100" height="100" rx="5" fill="var(--building)"/><g fill="var(--window)">{[0,1,2].map(a => [0,1,2].map(b => <circle key={`${a}-${b}`} cx={x+20+a*28} cy={y+20+b*27} r="2" opacity={(a+b)%2 ? .25 : .7}/>))}</g></g>))}
      <path d="M185 0h130v500H185zM0 185h500v130H0z" fill="var(--road)"/>
      <rect x="185" y="185" width="130" height="130" fill="var(--road-center)"/>
      <path d="M248 0v184M252 316v184M0 248h184M316 252h184" stroke="var(--lane)" strokeWidth="2" strokeDasharray="12 12" className="lane-flow"/>
      <circle cx="250" cy="250" r="68" fill="url(#centerGlow)" className="sensor-pulse"/>
      {[0,1,2,3].map((road) => {
        const transforms = ["translate(292 135)", "translate(365 292) rotate(90)", "translate(208 365) rotate(180)", "translate(135 208) rotate(270)"];
        return <g key={road} transform={transforms[road]}>
          <rect width="22" height="54" rx="7" fill="var(--signal-housing)" stroke={roads[road].color} strokeOpacity=".3"/>
          <circle cx="11" cy="11" r="5" fill={road === activeRoadIndex ? "var(--signal-off-red)" : "var(--destructive)"} filter={road !== activeRoadIndex ? "url(#signalGlow)" : undefined}/>
          <circle cx="11" cy="27" r="5" fill="var(--signal-off-amber)"/>
          <motion.circle cx="11" cy="43" r="5" fill={road === activeRoadIndex ? "var(--success)" : "var(--signal-off-green)"} animate={{ opacity: road === activeRoadIndex ? [1,.65,1] : .65 }} filter={road === activeRoadIndex ? "url(#signalGlow)" : undefined}/>
        </g>;
      })}
      {cars.map((c) => <g key={`n${c}`} transform={`translate(${223 + (c%2)*28} ${155-c*25})`}><rect width="18" height="11" rx="3" fill="var(--vehicle-a)"/><circle cx="3" cy="10" r="1" fill="var(--foreground)"/><circle cx="15" cy="10" r="1" fill="var(--foreground)"/></g>)}
      {cars.map((c) => <g key={`e${c}`} transform={`translate(${334+c*25} ${223+(c%2)*28}) rotate(90)`}><rect width="18" height="11" rx="3" fill="var(--vehicle-b)"/><circle cx="3" cy="10" r="1" fill="var(--foreground)"/><circle cx="15" cy="10" r="1" fill="var(--foreground)"/></g>)}
      {cars.slice(0,4).map((c) => <g key={`s${c}`} transform={`translate(${223+(c%2)*28} ${334+c*25}) rotate(180)`}><rect width="18" height="11" rx="3" fill="var(--vehicle-c)"/></g>)}
      {cars.slice(0,4).map((c) => <g key={`w${c}`} transform={`translate(${166-c*25} ${223+(c%2)*28}) rotate(270)`}><rect width="18" height="11" rx="3" fill="var(--vehicle-d)"/></g>)}
      <g className="svg-label"><text x="250" y="24" textAnchor="middle" fill={roads[0].color}>NORTH · {roads[0].vehicleCount}</text><text x="452" y="174" textAnchor="middle" fill={roads[1].color}>EAST · {roads[1].vehicleCount}</text><text x="250" y="486" textAnchor="middle" fill={roads[2].color}>SOUTH · {roads[2].vehicleCount}</text><text x="48" y="174" textAnchor="middle" fill={roads[3].color}>WEST · {roads[3].vehicleCount}</text></g>
    </svg>
  );
}