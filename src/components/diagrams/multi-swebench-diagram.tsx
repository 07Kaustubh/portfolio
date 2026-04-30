export function MultiSWEBenchDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 520"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Multi-SWE-Bench LLM evaluation pipeline architecture diagram showing 4 stages: Data Ingestion, Docker Build, LLM Inference, and Evaluation"
    >
      {/* Background grid pattern */}
      <defs>
        <pattern id="msb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.05" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="800" height="520" fill="url(#msb-grid)" />

      {/* Stage 0: Data Ingestion */}
      <rect x="20" y="20" width="180" height="110" rx="12" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.2" />
      <text x="110" y="48" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">STAGE 0</text>
      <text x="110" y="68" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">Data Ingestion</text>
      <text x="110" y="90" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">HuggingFace Dataset</text>
      <text x="110" y="108" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">239 Rust Issues × 10 Repos</text>

      {/* Arrow 0→1 */}
      <line x1="200" y1="75" x2="240" y2="75" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#msb-arrow)" />

      {/* Stage 1: Docker Build */}
      <rect x="240" y="20" width="180" height="110" rx="12" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.2" />
      <text x="330" y="48" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">STAGE 1</text>
      <text x="330" y="68" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">Docker Build</text>
      <text x="330" y="90" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">Per-Repo Agent Images</text>
      <text x="330" y="108" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">mswebench/org_m_repo:base</text>

      {/* Arrow 1→2 */}
      <line x1="420" y1="75" x2="460" y2="75" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#msb-arrow)" />

      {/* Stage 2: Inference */}
      <rect x="460" y="20" width="180" height="110" rx="12" fill="var(--accent, #8b5cf6)" fillOpacity="0.1" stroke="var(--accent, #8b5cf6)" strokeOpacity="0.3" />
      <text x="550" y="48" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">STAGE 2</text>
      <text x="550" y="68" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">LLM Inference</text>
      <text x="550" y="90" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">Kimi K2.5 via AWS Bedrock</text>
      <text x="550" y="108" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">4 Temps × 500 Turns/Task</text>

      {/* Arrow 2→3 */}
      <line x1="640" y1="75" x2="680" y2="75" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" markerEnd="url(#msb-arrow)" />

      {/* Stage 3: Evaluation */}
      <rect x="600" y="20" width="180" height="110" rx="12" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.2" />
      <text x="690" y="48" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="11" fontFamily="monospace">STAGE 3</text>
      <text x="690" y="68" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">Evaluation</text>
      <text x="690" y="90" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">Pass@K Metrics</text>
      <text x="690" y="108" textAnchor="middle" fill="currentColor" fillOpacity="0.6" fontSize="11">Failure Analysis</text>

      {/* Agent Loop Detail */}
      <rect x="80" y="180" width="640" height="160" rx="12" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="6 3" />
      <text x="400" y="208" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="12" fontFamily="monospace">AGENT EVALUATION LOOP (per instance)</text>

      {/* Docker Container */}
      <rect x="110" y="230" width="140" height="80" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.2" />
      <text x="180" y="255" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">Docker Container</text>
      <text x="180" y="275" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">Repo @ base_commit</text>
      <text x="180" y="293" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">cargo build/test</text>

      {/* Arrow → Agent */}
      <line x1="250" y1="270" x2="310" y2="270" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#msb-arrow)" />

      {/* Agent */}
      <rect x="310" y="230" width="160" height="80" rx="8" fill="var(--accent, #8b5cf6)" fillOpacity="0.1" stroke="var(--accent, #8b5cf6)" strokeOpacity="0.3" />
      <text x="390" y="255" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">OpenHands Agent</text>
      <text x="390" y="275" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">file_editor + terminal</text>
      <text x="390" y="293" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">up to 500 turns</text>

      {/* Arrow → Output */}
      <line x1="470" y1="270" x2="530" y2="270" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#msb-arrow)" />

      {/* Output */}
      <rect x="530" y="230" width="160" height="80" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.2" />
      <text x="610" y="255" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="500">Patch Output</text>
      <text x="610" y="275" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">git diff → .jsonl</text>
      <text x="610" y="293" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="10">history + metrics</text>

      {/* Analysis Layer */}
      <rect x="80" y="390" width="640" height="110" rx="12" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.15" />
      <text x="400" y="418" textAnchor="middle" fill="currentColor" fillOpacity="0.5" fontSize="12" fontFamily="monospace">ANALYSIS & REPORTING</text>

      {/* Analysis boxes */}
      <rect x="110" y="435" width="120" height="45" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="170" y="462" textAnchor="middle" fill="currentColor" fontSize="11">Pass@K Calc</text>

      <rect x="260" y="435" width="120" height="45" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="320" y="462" textAnchor="middle" fill="currentColor" fontSize="11">Failure Modes</text>

      <rect x="410" y="435" width="120" height="45" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="470" y="462" textAnchor="middle" fill="currentColor" fontSize="11">Trajectory 450L</text>

      <rect x="560" y="435" width="120" height="45" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.15" />
      <text x="620" y="462" textAnchor="middle" fill="currentColor" fontSize="11">Report Gen</text>

      {/* Arrow from evaluation loop to analysis */}
      <line x1="400" y1="340" x2="400" y2="390" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" markerEnd="url(#msb-arrow)" />

      {/* Arrow marker */}
      <defs>
        <marker id="msb-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <path d="M 0 0 L 8 3 L 0 6 Z" fill="currentColor" fillOpacity="0.4" />
        </marker>
      </defs>
    </svg>
  );
}
