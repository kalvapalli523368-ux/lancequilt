import './PracticeIllustrations.css';

interface IllustrationProps {
  id: string;
}

function ElectronicsGraphic() {
  return (
    <div
      className="visual-frame visual-frame--paper"
      role="img"
      aria-label="6-layer mixed-signal PCB layout and hardware architecture schematic"
    >
      <div className="visual-top">
        <span className="visual-tag">PCB LAYOUT // MIXED-SIGNAL</span>
        <span className="visual-meta">ALTIUM · KICAD</span>
      </div>

      <div className="pcb-board">
        <div className="pcb-board__header">
          <span className="visual-meta">REV 2.4 · 6-LAYER FR4</span>
          <span className="pcb-badge">DFM VERIFIED</span>
        </div>

        <svg
          className="pcb-canvas"
          viewBox="0 0 460 156"
          fill="none"
          aria-hidden="true"
        >
          {/* Left I/O pads */}
          <rect x="6" y="24" width="38" height="108" fill="#FFFFFF" stroke="#182463" strokeWidth="1.4" />
          <rect x="16" y="38" width="18" height="10" fill="#0284C7" />
          <rect x="16" y="58" width="18" height="10" fill="#182463" />
          <rect x="16" y="78" width="18" height="10" fill="#182463" />
          <rect x="16" y="98" width="18" height="10" fill="#0EA5E9" />

          {/* Cerulean differential signal traces */}
          <g stroke="#0284C7" strokeWidth="2.2" strokeLinecap="square">
            <path d="M44 43H112L134 65H176" />
            <path d="M44 63H104L126 85H176" />
            <path d="M284 65H332L354 43H416" />
            <path d="M284 85H342L364 63H416" />
          </g>

          {/* Deep navy power/ground routing */}
          <g stroke="#182463" strokeWidth="2" strokeLinecap="square">
            <path d="M44 103H120L142 97H176" />
            <path d="M284 105H346L368 122H416" />
            <path d="M230 12V30" />
            <path d="M230 126V146" />
          </g>

          {/* Vias */}
          <g fill="#F6F8FB" stroke="#182463" strokeWidth="1.5">
            <circle cx="112" cy="43" r="3.5" />
            <circle cx="104" cy="63" r="3.5" />
            <circle cx="332" cy="65" r="3.5" />
            <circle cx="342" cy="85" r="3.5" />
            <circle cx="120" cy="103" r="3.5" />
            <circle cx="346" cy="105" r="3.5" />
          </g>

          {/* Central QFN MCU */}
          <rect x="176" y="30" width="108" height="96" fill="#0E153A" />
          <rect x="188" y="42" width="84" height="72" fill="#141E4E" stroke="#3B4D8F" />
          <circle cx="196" cy="50" r="3" fill="#38BDF8" />
          <text
            x="230"
            y="77"
            textAnchor="middle"
            fill="#F1F5F9"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="13"
            fontWeight="600"
          >
            MCU / SoC
          </text>
          <text
            x="230"
            y="95"
            textAnchor="middle"
            fill="#9DB0CE"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
          >
            QFN-64 · 3V3
          </text>

          {/* Right RF & Power stages */}
          <rect x="416" y="24" width="38" height="58" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
          <text
            x="435"
            y="50"
            textAnchor="middle"
            fill="#0284C7"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="600"
          >
            RF
          </text>
          <text
            x="435"
            y="65"
            textAnchor="middle"
            fill="#3E4C63"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
          >
            50 Ω
          </text>

          <rect x="416" y="96" width="38" height="40" fill="#FFFFFF" stroke="#182463" strokeWidth="1.4" />
          <text
            x="435"
            y="120"
            textAnchor="middle"
            fill="#182463"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fontWeight="600"
          >
            PMIC
          </text>
        </svg>

        <div className="pcb-specs">
          <div className="pcb-spec-cell">
            <strong>ANALOG &amp; I/O</strong>
            <span>CAN · RS-485 · SPI</span>
          </div>
          <div className="pcb-spec-cell">
            <strong>IMPEDANCE</strong>
            <span>50 Ω RF · 90 Ω USB</span>
          </div>
          <div className="pcb-spec-cell">
            <strong>POWER STAGE</strong>
            <span>94% Eff · &lt;15 µA</span>
          </div>
        </div>
      </div>

      <span className="visual-foot">
        BOM DERATING · THERMAL RELIEF · EMI PRE-COMPLIANCE
      </span>
    </div>
  );
}

function IoTGraphic() {
  return (
    <div
      className="visual-frame visual-frame--dark"
      role="img"
      aria-label="IoT edge-to-cloud telemetry and OTA update topology"
    >
      <div className="visual-top">
        <span className="visual-tag">TOPOLOGY // EDGE-TO-CLOUD</span>
        <span className="visual-meta">TLS 1.3 · OTA</span>
      </div>

      <div className="iot-grid">
        <div className="iot-col">
          <div className="iot-node">
            <span className="iot-node__title">
              <span className="iot-dot" aria-hidden="true" />
              Sensor Node
            </span>
            <span className="iot-node__sub">BLE 5.x · Zephyr</span>
          </div>
          <div className="iot-node">
            <span className="iot-node__title">
              <span className="iot-dot" aria-hidden="true" />
              Industrial PLC
            </span>
            <span className="iot-node__sub">RS-485 · Modbus</span>
          </div>
          <div className="iot-node">
            <span className="iot-node__title">
              <span className="iot-dot" aria-hidden="true" />
              Remote Asset
            </span>
            <span className="iot-node__sub">LoRaWAN / NB-IoT</span>
          </div>
        </div>

        <div className="iot-gateway">
          <div>
            <span className="iot-gateway__eyebrow">EDGE GATEWAY</span>
            <h3 className="iot-gateway__name">Embedded Linux / RTOS</h3>
          </div>
          <ul className="iot-gateway__list">
            <li>Local Ring Buffer</li>
            <li>X.509 Provisioning</li>
            <li>Dual-Bank OTA</li>
            <li>Watchdog Recovery</li>
          </ul>
        </div>

        <div className="iot-col">
          <div className="iot-node">
            <span className="iot-node__title">MQTT Broker</span>
            <span className="iot-node__sub">Time-Series Ingest</span>
          </div>
          <div className="iot-node">
            <span className="iot-node__title">Fleet Health</span>
            <span className="iot-node__sub">Remote Diagnostics</span>
          </div>
        </div>
      </div>

      <span className="visual-foot">
        STORE-AND-FORWARD RECOVERY · DETERMINISTIC FIELD UPTIME
      </span>
    </div>
  );
}

function RecruitmentGraphic() {
  return (
    <div
      className="visual-frame visual-frame--paper"
      role="img"
      aria-label="Practitioner-vetted technical recruitment screening pipeline"
    >
      <div className="visual-top">
        <span className="visual-tag">VETTING PIPELINE // ENGINEER LED</span>
        <span className="visual-meta">HYDERABAD R&amp;D</span>
      </div>

      <div className="vet-grid">
        <div className="vet-col vet-col--light">
          <span className="vet-col__step">01 // Calibration</span>
          <h3 className="vet-col__title">Stack Mapping</h3>
          <div className="vet-items">
            <div className="vet-item-light">MCU &amp; RTOS Target</div>
            <div className="vet-item-light">CAD &amp; PCB Rules</div>
            <div className="vet-item-light">Lab Debug Scope</div>
          </div>
          <span className="vet-note">No keyword spam</span>
        </div>

        <div className="vet-col vet-col--dark">
          <span className="vet-col__step">02 // Bench Check</span>
          <h3 className="vet-col__title">Engineer Audit</h3>
          <div className="vet-items">
            <div className="vet-item-dark">
              <span>Schematic Review</span>
              <div className="vet-bar">
                <div className="vet-bar__fill" style={{ width: '86%' }} />
              </div>
            </div>
            <div className="vet-item-dark">
              <span>C / DMA / ISR</span>
              <div className="vet-bar">
                <div className="vet-bar__fill" style={{ width: '92%' }} />
              </div>
            </div>
            <div className="vet-item-dark">
              <span>Protocol Debug</span>
              <div className="vet-bar">
                <div className="vet-bar__fill" style={{ width: '78%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="vet-col vet-col--accent">
          <span className="vet-col__step">03 // Shortlist</span>
          <h3 className="vet-col__title">Vetted Talent</h3>
          <div className="vet-items">
            <div className="vet-candidate">
              <strong>Embedded Lead</strong>
              <span>VERIFIED · RTOS</span>
            </div>
            <div className="vet-candidate">
              <strong>PCB Layout Eng</strong>
              <span>VERIFIED · ALTIUM</span>
            </div>
            <div className="vet-candidate">
              <strong>IoT Architect</strong>
              <span>VERIFIED · LINUX</span>
            </div>
          </div>
        </div>
      </div>

      <span className="visual-foot">
        PERMANENT &amp; CONTRACT-TO-HIRE · HIGH-SIGNAL TECHNICAL NOTES
      </span>
    </div>
  );
}

export function PracticeIllustration({ id }: IllustrationProps) {
  if (id === 'electronics') return <ElectronicsGraphic />;
  if (id === 'iot') return <IoTGraphic />;
  return <RecruitmentGraphic />;
}
