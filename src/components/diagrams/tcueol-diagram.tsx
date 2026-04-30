export function TCUEOLDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 480"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Production management platform architecture diagram showing React client, Flask API layer with Blueprints, and MongoDB database layer with per-device architecture"
    >
      <defs>
        <pattern id="tcu-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.05" strokeWidth="0.5" />
        </pattern>
        <marker id="tcu-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <path d="M 0 0 L 8 3 L 0 6 Z" fill="currentColor" fillOpacity="0.4" />
        </marker>
      </defs>
      <rect width="800" height="480" fill="url(#tcu-grid)" />

      {/* Client Layer */}
      <rect x="20" y="20" width="760" height="90" rx="12" fill="var(--accent, #8b5cf6)" fillOpacity="0.08" stroke="var(--accent, #8b5cf6)" strokeOpacity="0.2" />
      <text x="400" y="45" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">CLIENT LAYER</text>
      <text x="400" y="68" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">React SPA (Vite)</text>
      <text x="400" y="90" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">Role-Based Routing • ProtectedRoute • DashboardLayout • Socket.IO Client</text>

      {/* Arrow down */}
      <line x1="400" y1="110" x2="400" y2="145" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#tcu-arrow)" />
      <text x="430" y="133" fill="currentColor" fillOpacity="0.4" fontSize="10">REST + WebSocket</text>

      {/* API Layer */}
      <rect x="20" y="145" width="760" height="120" rx="12" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.15" />
      <text x="400" y="168" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">API LAYER — Flask Application</text>

      {/* Blueprint boxes */}
      <rect x="45" y="185" width="140" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="115" y="207" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">Info Blueprint</text>
      <text x="115" y="225" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Production Tracking</text>

      <rect x="210" y="185" width="140" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="280" y="207" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">Store Blueprint</text>
      <text x="280" y="225" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Warehouse FIFO</text>

      <rect x="375" y="185" width="140" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="445" y="207" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">Device Admin</text>
      <text x="445" y="225" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Config & Firmware</text>

      <rect x="540" y="185" width="140" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="610" y="207" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">Store Admin</text>
      <text x="610" y="225" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Inventory Mgmt</text>

      {/* Arrow down */}
      <line x1="400" y1="265" x2="400" y2="300" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#tcu-arrow)" />

      {/* Database Layer */}
      <rect x="20" y="300" width="760" height="160" rx="12" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.15" />
      <text x="400" y="323" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">DATABASE LAYER — MongoDB (Per-Device Architecture)</text>

      {/* DB boxes */}
      <rect x="45" y="340" width="120" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="105" y="362" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="500">DBManager</text>
      <text x="105" y="380" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Base Class</text>

      <rect x="190" y="340" width="120" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="250" y="362" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="500">InfoDB</text>
      <text x="250" y="380" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Workflows</text>

      <rect x="335" y="340" width="120" height="55" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="395" y="362" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="500">StoreDB</text>
      <text x="395" y="380" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">FIFO Warehouse</text>

      <rect x="480" y="340" width="280" height="100" rx="8" fill="var(--accent, #8b5cf6)" fillOpacity="0.08" stroke="var(--accent, #8b5cf6)" strokeOpacity="0.2" />
      <text x="620" y="362" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="600">DeviceManager</text>
      <text x="620" y="382" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">One instance per device type</text>
      <text x="620" y="400" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Each → own MongoDB database</text>
      <text x="620" y="418" textAnchor="middle" fill="currentColor" fillOpacity="0.4" fontSize="9">EMS_TESTER • EMS_OQC • ZEN_TESTER • ZEN_CONFIG • ZEN_PRINTER • ZEN_PACKER</text>

      {/* Disclaimer */}
      <text x="400" y="475" textAnchor="middle" fill="currentColor" fillOpacity="0.3" fontSize="10" fontStyle="italic">
        Architecture simplified for confidentiality. Details available upon request.
      </text>
    </svg>
  );
}
