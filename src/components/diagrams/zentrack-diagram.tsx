export function ZentrackDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="IoT device configuration tool architecture diagram showing modular layers: UI factories, services, config, and transport abstraction for Serial, USB, BLE, and TCP"
    >
      <defs>
        <pattern id="zen-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.05" strokeWidth="0.5" />
        </pattern>
        <marker id="zen-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <path d="M 0 0 L 8 3 L 0 6 Z" fill="currentColor" fillOpacity="0.4" />
        </marker>
      </defs>
      <rect width="800" height="500" fill="url(#zen-grid)" />

      {/* Entry Point */}
      <rect x="280" y="15" width="240" height="60" rx="12" fill="var(--accent, #8b5cf6)" fillOpacity="0.1" stroke="var(--accent, #8b5cf6)" strokeOpacity="0.3" />
      <text x="400" y="42" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">App Entry Point</text>
      <text x="400" y="62" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11">Config Selector → MainWindow</text>

      {/* Arrow down */}
      <line x1="400" y1="75" x2="400" y2="110" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#zen-arrow)" />

      {/* Main Window (Orchestrator) */}
      <rect x="200" y="110" width="400" height="55" rx="12" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.2" />
      <text x="400" y="138" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">MainWindow — Orchestrator</text>
      <text x="400" y="155" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Wires services, signals, UI factories • Handles nav clicks, save/get flows</text>

      {/* Three branches down */}
      <line x1="200" y1="165" x2="200" y2="210" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#zen-arrow)" />
      <line x1="400" y1="165" x2="400" y2="210" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#zen-arrow)" />
      <line x1="600" y1="165" x2="600" y2="210" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#zen-arrow)" />

      {/* UI Layer */}
      <rect x="60" y="210" width="240" height="120" rx="12" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.15" />
      <text x="180" y="232" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">UI LAYER</text>

      <rect x="80" y="245" width="95" height="35" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="128" y="267" textAnchor="middle" fill="currentColor" fontSize="10">PageFactory</text>

      <rect x="185" y="245" width="95" height="35" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="233" y="267" textAnchor="middle" fill="currentColor" fontSize="10">WidgetFactory</text>

      <rect x="80" y="288" width="200" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="180" y="308" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">JSON Config → Dynamic UI</text>

      {/* Services Layer */}
      <rect x="320" y="210" width="200" height="120" rx="12" fill="var(--accent, #8b5cf6)" fillOpacity="0.08" stroke="var(--accent, #8b5cf6)" strokeOpacity="0.2" />
      <text x="420" y="232" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">SERVICES</text>

      <rect x="335" y="245" width="170" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="420" y="265" textAnchor="middle" fill="currentColor" fontSize="10">CommandProcessor</text>

      <rect x="335" y="283" width="170" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="420" y="303" textAnchor="middle" fill="currentColor" fontSize="10">CommunicationManager</text>

      {/* Config Layer */}
      <rect x="540" y="210" width="200" height="120" rx="12" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.15" />
      <text x="640" y="232" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">CONFIG</text>

      <rect x="555" y="245" width="170" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="640" y="265" textAnchor="middle" fill="currentColor" fontSize="10">AppConfig (JSON-driven)</text>

      <rect x="555" y="283" width="170" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="640" y="303" textAnchor="middle" fill="currentColor" fontSize="10">Protocol Constants</text>

      {/* Arrow from Services to Transport */}
      <line x1="420" y1="330" x2="420" y2="370" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#zen-arrow)" />
      <text x="445" y="355" fill="currentColor" fillOpacity="0.4" fontSize="10">$ZEN Binary Protocol + CRC-8</text>

      {/* Transport Layer */}
      <rect x="100" y="370" width="600" height="75" rx="12" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.15" />
      <text x="400" y="393" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">TRANSPORT ABSTRACTION LAYER</text>

      <rect x="130" y="405" width="110" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="185" y="425" textAnchor="middle" fill="currentColor" fontSize="10">Serial (RS-232)</text>

      <rect x="260" y="405" width="110" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="315" y="425" textAnchor="middle" fill="currentColor" fontSize="10">USB (pyusb)</text>

      <rect x="390" y="405" width="110" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="445" y="425" textAnchor="middle" fill="currentColor" fontSize="10">BLE (bleak)</text>

      <rect x="520" y="405" width="110" height="30" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="575" y="425" textAnchor="middle" fill="currentColor" fontSize="10">TCP Socket</text>

      {/* Physical devices */}
      <line x1="400" y1="445" x2="400" y2="475" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#zen-arrow)" />
      <text x="400" y="495" textAnchor="middle" fill="currentColor" fillOpacity="0.4" fontSize="11" fontStyle="italic">Physical IoT Devices / Jigs / BLE Modules</text>

      {/* Disclaimer */}
      <text x="795" y="495" textAnchor="end" fill="currentColor" fillOpacity="0.25" fontSize="9" fontStyle="italic">
        Architecture simplified for confidentiality.
      </text>
    </svg>
  );
}
