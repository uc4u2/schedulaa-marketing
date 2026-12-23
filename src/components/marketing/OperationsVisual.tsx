import './operations-visual.css';

export default function OperationsVisual({ kind }: { kind: 'payroll' | 'field' }) {
  if (kind === 'payroll') {
    return <div className="ops-visual ops-payroll" role="img" aria-label="Illustration of reviewing approved hours and preparing payroll"><div className="ops-sheet"><span className="ops-kicker">TEAM OPERATIONS</span><strong>From hours to payroll</strong><div className="ops-row"><span>✓</span><div><b>Approved timesheets</b><small>Review hours and exceptions</small></div><em>Ready</em></div><div className="ops-row"><span>▤</span><div><b>Payroll review</b><small>Check the details for your team</small></div><em>In review</em></div><div className="ops-foot">A clearer next step for payday</div></div></div>;
  }
  return <div className="ops-visual ops-field" role="img" aria-label="Illustration of a field work order assigned to a technician"><div className="ops-sheet"><span className="ops-kicker">FIELD OPERATIONS</span><strong>Work order #1048</strong><div className="ops-row"><span>⌁</span><div><b>AC repair</b><small>NorthStar HVAC · Daniel Carter</small></div><em>Assigned</em></div><div className="ops-route"><i/> Scheduled <span>→</span> On the way <span>→</span> Complete</div><div className="ops-foot">Work details and updates in one place</div></div></div>;
}
