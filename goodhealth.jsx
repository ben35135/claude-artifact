import { useState } from "react";

const TEAL = "#1D9E75";
const TEAL_LIGHT = "#E1F5EE";
const TEAL_MID = "#0F6E56";
const BLUE = "#378ADD";
const BLUE_LIGHT = "#E6F1FB";
const PURPLE = "#7F77DD";
const PURPLE_LIGHT = "#EEEDFE";
const AMBER = "#BA7517";
const AMBER_LIGHT = "#FAEEDA";
const RED = "#E24B4A";
const RED_LIGHT = "#FCEBEB";
const SIDEBAR_BG = "#1C2A35";
const SIDEBAR_HOVER = "#253545";
const SIDEBAR_ACTIVE = "#2E4155";
const MUTED = "#6B7280";
const BORDER = "rgba(0,0,0,0.09)";
const SURFACE = "#ffffff";
const BG = "#F7F8FA";

const PATIENTS = [
  { id: 1, name: "James Whitfield", dob: "1975-03-12", condition: "Hypertension", physician: "Dr. Smith", status: "Active" },
  { id: 2, name: "Maria Santos", dob: "1988-07-22", condition: "Cardiology", physician: "Dr. Lee", status: "Active" },
  { id: 3, name: "Robert Chen", dob: "1962-11-05", condition: "Diabetes T2", physician: "Dr. Smith", status: "Active" },
  { id: 4, name: "Linda Park", dob: "1990-02-18", condition: "Respiratory", physician: "Dr. Patel", status: "Discharged" },
  { id: 5, name: "Thomas Moore", dob: "1955-09-30", condition: "Orthopedic", physician: "Dr. Smith", status: "Active" },
];

const STAFF = [
  { id: 1, name: "Dr. Emily Lee", role: "Doctor", dept: "Cardiology", shift: "Day", status: "On Duty" },
  { id: 2, name: "Dr. Raj Patel", role: "Doctor", dept: "General", shift: "Day", status: "On Duty" },
  { id: 3, name: "Nurse Sarah Kim", role: "Nurse", dept: "ICU", shift: "Night", status: "Off Duty" },
  { id: 4, name: "Nurse Mike Torres", role: "Nurse", dept: "Emergency", shift: "Day", status: "On Duty" },
  { id: 5, name: "Nurse Jane Adams", role: "Nurse", dept: "Pediatrics", shift: "Evening", status: "On Duty" },
];

const PRESCRIPTIONS = [
  { id: 1, patient: "James Whitfield", med: "Lisinopril", dose: "10mg daily", by: "Dr. Smith", date: "2026-04-28", status: "Active" },
  { id: 2, patient: "Maria Santos", med: "Atorvastatin", dose: "40mg nightly", by: "Dr. Lee", date: "2026-05-01", status: "Pending" },
  { id: 3, patient: "Robert Chen", med: "Metformin", dose: "500mg 2x daily", by: "Dr. Smith", date: "2026-04-15", status: "Active" },
  { id: 4, patient: "Linda Park", med: "Amoxicillin", dose: "500mg 3x daily", by: "Dr. Patel", date: "2026-04-30", status: "Refill" },
];

const APPOINTMENTS = [
  { id: 1, time: "09:00", patient: "James Whitfield", type: "General Checkup", room: "Rm 104", urgent: false },
  { id: 2, time: "10:30", patient: "Maria Santos", type: "Cardiology Follow-up", room: "Rm 212", urgent: true },
  { id: 3, time: "11:00", patient: "Robert Chen", type: "Blood Work Review", room: "Lab A", urgent: false },
  { id: 4, time: "14:00", patient: "Thomas Moore", type: "Physiotherapy", room: "Gym B", urgent: false },
  { id: 5, time: "15:30", patient: "Linda Park", type: "Discharge Review", room: "Rm 108", urgent: false },
];

const SHIFT_SCHEDULE = [
  { name: "Dr. Smith", role: "Doctor", days: ["Day", "Day", "Day", "Off", "Day"] },
  { name: "Dr. Lee", role: "Doctor", days: ["Day", "Off", "Day", "Day", "Day"] },
  { name: "Dr. Patel", role: "Doctor", days: ["Off", "Day", "Day", "Day", "Night"] },
  { name: "Nurse Kim", role: "Nurse", days: ["Night", "Night", "Off", "Night", "Night"] },
  { name: "Nurse Torres", role: "Nurse", days: ["Day", "Day", "Day", "Day", "Off"] },
];

const APT_DAYS = [3, 7, 10, 12, 14, 17, 19, 21, 23];

function Badge({ text, type }) {
  const map = {
    Active: { bg: TEAL_LIGHT, color: TEAL_MID },
    "On Duty": { bg: TEAL_LIGHT, color: TEAL_MID },
    Discharged: { bg: AMBER_LIGHT, color: AMBER },
    "Off Duty": { bg: AMBER_LIGHT, color: AMBER },
    Pending: { bg: AMBER_LIGHT, color: AMBER },
    Refill: { bg: BLUE_LIGHT, color: "#185FA5" },
    Day: { bg: TEAL_LIGHT, color: TEAL_MID },
    Night: { bg: BLUE_LIGHT, color: "#185FA5" },
    Evening: { bg: PURPLE_LIGHT, color: "#3C3489" },
    Off: { bg: "#F1EFE8", color: "#5F5E5A" },
    Urgent: { bg: RED_LIGHT, color: "#A32D2D" },
  };
  const style = map[text] || map[type] || { bg: BLUE_LIGHT, color: "#185FA5" };
  return (
    <span style={{ background: style.bg, color: style.color, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, display: "inline-block" }}>
      {text}
    </span>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: SURFACE, borderRadius: 16, padding: 28, width: 480, maxWidth: "95vw", maxHeight: "85vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>{title}</h2>
          <button onClick={onClose} style={{ border: "none", background: "none", fontSize: 20, cursor: "pointer", color: MUTED }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormGroup({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, fontWeight: 500, color: MUTED }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = { padding: "9px 12px", border: `1px solid ${BORDER}`, borderRadius: 7, fontSize: 13, fontFamily: "inherit", color: "#1a1a2e", background: BG, outline: "none" };

function TimelineItem({ time, title, sub, variant }) {
  const colors = {
    normal: { border: TEAL, bg: TEAL_LIGHT },
    urgent: { border: RED, bg: RED_LIGHT },
    break: { border: AMBER, bg: AMBER_LIGHT },
  };
  const c = colors[variant] || colors.normal;
  return (
    <div style={{ display: "flex", gap: 14, padding: "12px", borderRadius: 8, borderLeft: `3px solid ${c.border}`, background: c.bg }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: MUTED, minWidth: 52, marginTop: 2 }}>{time}</div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{sub}</div>
      </div>
    </div>
  );
}

function SectionCard({ title, action, children }) {
  return (
    <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, overflow: "hidden", marginBottom: 16 }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600 }}>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function Btn({ children, onClick, variant = "outline", small }) {
  const base = { padding: small ? "5px 10px" : "7px 14px", borderRadius: 7, fontSize: small ? 12 : 13, fontWeight: 500, cursor: "pointer", border: "none", fontFamily: "inherit", transition: "all .15s" };
  const styles = {
    primary: { ...base, background: TEAL, color: "#fff" },
    outline: { ...base, background: "transparent", color: "#1a1a2e", border: `1px solid ${BORDER}` },
  };
  return <button onClick={onClick} style={styles[variant]}>{children}</button>;
}

function StatCard({ label, value, color, sub }) {
  const colors = { blue: BLUE, green: TEAL, purple: PURPLE };
  return (
    <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "20px 22px" }}>
      <div style={{ fontSize: 13, color: MUTED, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: -1, color: colors[color] || TEAL }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: MUTED, marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

// ---- PAGES ----
function HomePage({ user }) {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: -0.5 }}>Home</h1>
        <p style={{ color: MUTED, fontSize: 14, marginTop: 2 }}>Hello, {user.name}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="Today's Appointments" value="12" color="blue" sub="3 remaining today" />
        <StatCard label="Active Patients" value="48" color="green" sub="↑ 4 since yesterday" />
        <StatCard label="On-Duty Staff" value="24" color="purple" sub="6 nurses · 8 doctors" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <SectionCard title="Upcoming Appointments">
          <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            <TimelineItem time="09:00" title="James Whitfield" sub="General Checkup · Rm 104" variant="normal" />
            <TimelineItem time="10:30" title="Maria Santos" sub="Cardiology Follow-up · Rm 212" variant="urgent" />
            <TimelineItem time="11:00" title="Robert Chen" sub="Blood Work Review · Lab A" variant="normal" />
            <TimelineItem time="12:00" title="Lunch Break" sub="1 hour" variant="break" />
          </div>
        </SectionCard>
        <SectionCard title="Recent Prescriptions">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: BG }}>
                {["Patient", "Medication", "Status"].map(h => (
                  <th key={h} style={{ fontSize: 12, fontWeight: 500, color: MUTED, padding: "10px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRESCRIPTIONS.map(r => (
                <tr key={r.id} style={{ borderBottom: `1px solid ${BORDER}` }}>
                  <td style={{ padding: "11px 20px", fontSize: 13.5 }}>{r.patient.split(" ")[0][0]}. {r.patient.split(" ")[1]}</td>
                  <td style={{ padding: "11px 20px", fontSize: 13.5 }}>{r.med}</td>
                  <td style={{ padding: "11px 20px" }}><Badge text={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>
    </div>
  );
}

function PatientsPage() {
  const [patients, setPatients] = useState(PATIENTS);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", dob: "", condition: "", physician: "Dr. Smith" });

  function addPatient() {
    if (!form.firstName) return;
    setPatients(p => [...p, { id: Date.now(), name: `${form.firstName} ${form.lastName}`, dob: form.dob, condition: form.condition, physician: form.physician, status: "Active" }]);
    setModal(null);
    setForm({ firstName: "", lastName: "", dob: "", condition: "", physician: "Dr. Smith" });
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600 }}>Patients</h1>
        <p style={{ color: MUTED, fontSize: 14 }}>Manage and view patient records</p>
      </div>
      <SectionCard title="Patient Registry" action={<Btn variant="primary" onClick={() => setModal("add")}>+ Add Patient</Btn>}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: BG }}>
              {["Patient", "DOB", "Condition", "Physician", "Status", "Actions"].map(h => (
                <th key={h} style={{ fontSize: 12, fontWeight: 500, color: MUTED, padding: "10px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id} style={{ borderBottom: `1px solid ${BORDER}` }}>
                <td style={{ padding: "12px 20px", fontWeight: 500 }}>{p.name}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5, color: MUTED }}>{p.dob}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5 }}>{p.condition}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5 }}>{p.physician}</td>
                <td style={{ padding: "12px 20px" }}><Badge text={p.status} /></td>
                <td style={{ padding: "12px 20px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn small onClick={() => setModal(p)}>View</Btn>
                    <Btn small>Edit</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      {modal === "add" && (
        <Modal title="Add New Patient" onClose={() => setModal(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <FormGroup label="First Name"><input style={inputStyle} value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} placeholder="First name" /></FormGroup>
            <FormGroup label="Last Name"><input style={inputStyle} value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} placeholder="Last name" /></FormGroup>
            <FormGroup label="Date of Birth"><input style={inputStyle} type="date" value={form.dob} onChange={e => setForm(f => ({ ...f, dob: e.target.value }))} /></FormGroup>
            <FormGroup label="Condition"><input style={inputStyle} value={form.condition} onChange={e => setForm(f => ({ ...f, condition: e.target.value }))} placeholder="Primary condition" /></FormGroup>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Assigned Physician">
                <select style={inputStyle} value={form.physician} onChange={e => setForm(f => ({ ...f, physician: e.target.value }))}>
                  <option>Dr. Smith</option><option>Dr. Lee</option><option>Dr. Patel</option>
                </select>
              </FormGroup>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <Btn onClick={() => setModal(null)}>Cancel</Btn>
            <Btn variant="primary" onClick={addPatient}>Add Patient</Btn>
          </div>
        </Modal>
      )}

      {modal && typeof modal === "object" && (
        <Modal title="Patient Record" onClose={() => setModal(null)}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20, padding: 14, background: TEAL_LIGHT, borderRadius: 10 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: TEAL, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 16 }}>
              {modal.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>{modal.name}</div>
              <div style={{ color: MUTED, fontSize: 13 }}>{modal.condition}</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <FormGroup label="Date of Birth"><input style={{ ...inputStyle, background: "#f9f9f9" }} value={modal.dob} readOnly /></FormGroup>
            <FormGroup label="Physician"><input style={{ ...inputStyle, background: "#f9f9f9" }} value={modal.physician} readOnly /></FormGroup>
            <FormGroup label="Condition"><input style={{ ...inputStyle, background: "#f9f9f9" }} value={modal.condition} readOnly /></FormGroup>
            <FormGroup label="Status"><input style={{ ...inputStyle, background: "#f9f9f9" }} value={modal.status} readOnly /></FormGroup>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Medical Notes">
                <textarea style={{ ...inputStyle, height: 80, resize: "none" }} defaultValue="Patient in stable condition. Follow-up in 4 weeks." />
              </FormGroup>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <Btn onClick={() => setModal(null)}>Close</Btn>
            <Btn variant="primary">Save Changes</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StaffPage() {
  const [staff, setStaff] = useState(STAFF);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", role: "Doctor", dept: "General", shift: "Day" });

  function addStaff() {
    if (!form.name) return;
    setStaff(s => [...s, { id: Date.now(), ...form, status: "On Duty" }]);
    setModal(false);
    setForm({ name: "", role: "Doctor", dept: "General", shift: "Day" });
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600 }}>Staff</h1>
        <p style={{ color: MUTED, fontSize: 14 }}>Hospital staff directory and management</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <StatCard label="Doctors" value={staff.filter(s => s.role === "Doctor").length} color="blue" />
        <StatCard label="Nurses" value={staff.filter(s => s.role === "Nurse").length} color="green" />
      </div>
      <SectionCard title="Staff Directory" action={<Btn variant="primary" onClick={() => setModal(true)}>+ Add Staff</Btn>}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: BG }}>
              {["Name", "Role", "Department", "Shift", "Status", "Actions"].map(h => (
                <th key={h} style={{ fontSize: 12, fontWeight: 500, color: MUTED, padding: "10px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map(s => (
              <tr key={s.id} style={{ borderBottom: `1px solid ${BORDER}` }}>
                <td style={{ padding: "12px 20px", fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5 }}>{s.role}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5 }}>{s.dept}</td>
                <td style={{ padding: "12px 20px" }}><Badge text={s.shift} /></td>
                <td style={{ padding: "12px 20px" }}><Badge text={s.status} /></td>
                <td style={{ padding: "12px 20px" }}><Btn small>View</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      {modal && (
        <Modal title="Add Staff Member" onClose={() => setModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Full Name"><input style={inputStyle} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Dr. / Nurse ..." /></FormGroup>
            </div>
            <FormGroup label="Role">
              <select style={inputStyle} value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                <option>Doctor</option><option>Nurse</option><option>Technician</option><option>Admin</option>
              </select>
            </FormGroup>
            <FormGroup label="Department">
              <select style={inputStyle} value={form.dept} onChange={e => setForm(f => ({ ...f, dept: e.target.value }))}>
                <option>General</option><option>Cardiology</option><option>ICU</option><option>Emergency</option><option>Pediatrics</option>
              </select>
            </FormGroup>
            <FormGroup label="Shift">
              <select style={inputStyle} value={form.shift} onChange={e => setForm(f => ({ ...f, shift: e.target.value }))}>
                <option>Day</option><option>Night</option><option>Evening</option>
              </select>
            </FormGroup>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <Btn onClick={() => setModal(false)}>Cancel</Btn>
            <Btn variant="primary" onClick={addStaff}>Add Staff</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

function PrescriptionPage() {
  const [rxs, setRxs] = useState(PRESCRIPTIONS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ patient: "James Whitfield", med: "", dose: "", freq: "Once daily", by: "Dr. Smith" });

  function addRx() {
    if (!form.med) return;
    setRxs(r => [...r, { id: Date.now(), ...form, date: "2026-05-03", status: "Active" }]);
    setModal(false);
    setForm({ patient: "James Whitfield", med: "", dose: "", freq: "Once daily", by: "Dr. Smith" });
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600 }}>Prescriptions</h1>
        <p style={{ color: MUTED, fontSize: 14 }}>Medication management and tracking</p>
      </div>
      <SectionCard title="Active Prescriptions" action={<Btn variant="primary" onClick={() => setModal(true)}>+ New Prescription</Btn>}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: BG }}>
              {["Patient", "Medication", "Dosage", "Prescribed By", "Date", "Status"].map(h => (
                <th key={h} style={{ fontSize: 12, fontWeight: 500, color: MUTED, padding: "10px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rxs.map(r => (
              <tr key={r.id} style={{ borderBottom: `1px solid ${BORDER}` }}>
                <td style={{ padding: "12px 20px", fontWeight: 500 }}>{r.patient}</td>
                <td style={{ padding: "12px 20px" }}>{r.med}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5, color: MUTED }}>{r.dose}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5 }}>{r.by}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5, color: MUTED }}>{r.date}</td>
                <td style={{ padding: "12px 20px" }}><Badge text={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>

      {modal && (
        <Modal title="New Prescription" onClose={() => setModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Patient">
                <select style={inputStyle} value={form.patient} onChange={e => setForm(f => ({ ...f, patient: e.target.value }))}>
                  {PATIENTS.map(p => <option key={p.id}>{p.name}</option>)}
                </select>
              </FormGroup>
            </div>
            <FormGroup label="Medication"><input style={inputStyle} value={form.med} onChange={e => setForm(f => ({ ...f, med: e.target.value }))} placeholder="Drug name" /></FormGroup>
            <FormGroup label="Dosage"><input style={inputStyle} value={form.dose} onChange={e => setForm(f => ({ ...f, dose: e.target.value }))} placeholder="e.g. 10mg" /></FormGroup>
            <FormGroup label="Frequency">
              <select style={inputStyle} value={form.freq} onChange={e => setForm(f => ({ ...f, freq: e.target.value }))}>
                <option>Once daily</option><option>Twice daily</option><option>Three times daily</option><option>As needed</option>
              </select>
            </FormGroup>
            <FormGroup label="Prescribing Doctor">
              <select style={inputStyle} value={form.by} onChange={e => setForm(f => ({ ...f, by: e.target.value }))}>
                <option>Dr. Smith</option><option>Dr. Lee</option><option>Dr. Patel</option>
              </select>
            </FormGroup>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <Btn onClick={() => setModal(false)}>Cancel</Btn>
            <Btn variant="primary" onClick={addRx}>Issue Prescription</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

function AppointmentsPage() {
  const [apts, setApts] = useState(APPOINTMENTS);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ patient: "James Whitfield", time: "09:00", type: "General Checkup", room: "" });

  function addApt() {
    setApts(a => [...a, { id: Date.now(), ...form, urgent: false }]);
    setModal(false);
  }

  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const calDays = [];
  for (let i = 0; i < 4; i++) calDays.push({ d: null, offset: true });
  for (let d = 1; d <= 31; d++) calDays.push({ d, today: d === 3, hasApt: APT_DAYS.includes(d) });

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600 }}>Appointments</h1>
        <p style={{ color: MUTED, fontSize: 14 }}>Schedule and manage patient visits</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 16 }}>
        <SectionCard title="May 2026">
          <div style={{ padding: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: 4 }}>
              {days.map(d => <div key={d} style={{ textAlign: "center", fontSize: 10, fontWeight: 600, color: MUTED, padding: "6px 0", textTransform: "uppercase" }}>{d}</div>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
              {calDays.map((c, i) => (
                <div key={i} style={{
                  aspectRatio: 1, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8, fontSize: 13, cursor: c.d ? "pointer" : "default",
                  background: c.today ? TEAL : "transparent", color: c.today ? "#fff" : c.offset ? "#ddd" : "#1a1a2e",
                  fontWeight: c.today ? 600 : 400, position: "relative"
                }}>
                  {c.d}
                  {c.hasApt && <span style={{ position: "absolute", bottom: 3, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: c.today ? "#fff" : BLUE }} />}
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Today's Schedule" action={<Btn small variant="primary" onClick={() => setModal(true)}>+ Book</Btn>}>
          <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            {apts.sort((a, b) => a.time.localeCompare(b.time)).map(a => (
              <TimelineItem key={a.id} time={a.time} title={a.patient} sub={`${a.type} · ${a.room}`} variant={a.urgent ? "urgent" : "normal"} />
            ))}
          </div>
        </SectionCard>
      </div>

      {modal && (
        <Modal title="Book Appointment" onClose={() => setModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Patient">
                <select style={inputStyle} value={form.patient} onChange={e => setForm(f => ({ ...f, patient: e.target.value }))}>
                  {PATIENTS.map(p => <option key={p.id}>{p.name}</option>)}
                </select>
              </FormGroup>
            </div>
            <FormGroup label="Time"><input type="time" style={inputStyle} value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} /></FormGroup>
            <FormGroup label="Room"><input style={inputStyle} value={form.room} onChange={e => setForm(f => ({ ...f, room: e.target.value }))} placeholder="e.g. Rm 104" /></FormGroup>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Appointment Type">
                <select style={inputStyle} value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                  <option>General Checkup</option><option>Follow-up</option><option>Emergency</option><option>Lab Work</option><option>Physiotherapy</option>
                </select>
              </FormGroup>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <Btn onClick={() => setModal(false)}>Cancel</Btn>
            <Btn variant="primary" onClick={addApt}>Book Appointment</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

function ShiftPage() {
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 600 }}>Shift Management</h1>
        <p style={{ color: MUTED, fontSize: 14 }}>View and manage staff schedules</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <StatCard label="Today's Shift" value="Morning" color="green" />
        <StatCard label="On Duty Now" value="24" color="blue" />
      </div>
      <SectionCard title="Weekly Schedule">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: BG }}>
              {["Staff Member", "Role", ...dayNames].map(h => (
                <th key={h} style={{ fontSize: 12, fontWeight: 500, color: MUTED, padding: "10px 20px", borderBottom: `1px solid ${BORDER}`, textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SHIFT_SCHEDULE.map((s, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${BORDER}` }}>
                <td style={{ padding: "12px 20px", fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: "12px 20px", fontSize: 13.5 }}>{s.role}</td>
                {s.days.map((d, j) => <td key={j} style={{ padding: "12px 20px" }}><Badge text={d} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </SectionCard>
      <SectionCard title="Today's Timeline">
        <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
          <TimelineItem time="07:00" title="Morning Handoff" sub="Night → Day shift briefing · Conference Room B" variant="normal" />
          <TimelineItem time="08:00" title="Ward Rounds" sub="All active patient beds · Dr. Smith leading" variant="normal" />
          <TimelineItem time="12:00" title="Lunch Break" sub="Staggered — check rota" variant="break" />
          <TimelineItem time="15:00" title="Afternoon Review" sub="New admissions briefing" variant="normal" />
          <TimelineItem time="19:00" title="Evening Handoff" sub="Day → Night shift transition" variant="urgent" />
        </div>
      </SectionCard>
    </div>
  );
}

// ---- NAV ICONS ----
const HomeIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>;
const PatientIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const StaffIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const RxIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>;
const CalIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const ClockIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const MailIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const UserIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const SearchIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={MUTED} strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;

const NAV = [
  { id: "home", label: "Home", icon: HomeIcon, section: "main" },
  { id: "patients", label: "Patients", icon: PatientIcon, section: "main" },
  { id: "staff", label: "Staff", icon: StaffIcon, section: "main" },
  { id: "prescription", label: "Prescription", icon: RxIcon, badge: 3, section: "clinical" },
  { id: "appointments", label: "Appointments", icon: CalIcon, section: "clinical" },
  { id: "shift", label: "Shift", icon: ClockIcon, section: "clinical" },
];

const ROLES = ["Doctor", "Nurse", "Admin", "Receptionist"];

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "Dr. Smith", role: "Doctor" });
  const [loginName, setLoginName] = useState("Dr. Smith");
  const [selectedRole, setSelectedRole] = useState("Doctor");
  const [page, setPage] = useState("home");

  function doLogin() {
    setUser({ name: loginName || "Dr. Smith", role: selectedRole });
    setLoggedIn(true);
  }

  const pages = { home: <HomePage user={user} />, patients: <PatientsPage />, staff: <StaffPage />, prescription: <PrescriptionPage />, appointments: <AppointmentsPage />, shift: <ShiftPage /> };
  const initials = user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);

  if (!loggedIn) {
    return (
      <div style={{ minHeight: "100vh", background: SIDEBAR_BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');`}</style>
        <div style={{ background: SURFACE, borderRadius: 20, padding: 40, width: 380, textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
          <div style={{ width: 56, height: 56, background: "radial-gradient(circle at 40% 40%, #FFE566, #FFA500)", borderRadius: "50%", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>☀</div>
          <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 6 }}>GoodHealth</h1>
          <p style={{ color: MUTED, fontSize: 14, marginBottom: 24 }}>Hospital Management System</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input style={{ ...inputStyle, background: "#f5f5f5", fontSize: 14, padding: "11px 14px", borderRadius: 9, textAlign: "left" }} value={loginName} onChange={e => setLoginName(e.target.value)} placeholder="Full name" />
            <input style={{ ...inputStyle, background: "#f5f5f5", fontSize: 14, padding: "11px 14px", borderRadius: 9 }} type="password" defaultValue="password" placeholder="Password" />
            <div style={{ fontSize: 12, color: MUTED, textAlign: "left", marginTop: 4 }}>Sign in as</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {ROLES.map(r => (
                <div key={r} onClick={() => setSelectedRole(r)} style={{ padding: "10px", border: `2px solid ${selectedRole === r ? TEAL : BORDER}`, borderRadius: 9, cursor: "pointer", fontSize: 13, fontWeight: 500, background: selectedRole === r ? TEAL_LIGHT : BG, color: selectedRole === r ? TEAL_MID : "#1a1a2e", transition: "all .15s" }}>
                  {r === "Doctor" ? "🩺" : r === "Nurse" ? "💊" : r === "Admin" ? "📋" : "🗂"} {r}
                </div>
              ))}
            </div>
            <button onClick={doLogin} style={{ background: TEAL, color: "#fff", border: "none", borderRadius: 9, padding: "12px", fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 4, fontFamily: "inherit" }}>
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', sans-serif", background: BG }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap'); * { box-sizing: border-box; } body { margin: 0; }`}</style>

      {/* SIDEBAR */}
      <div style={{ width: 240, background: SIDEBAR_BG, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "radial-gradient(circle at 40% 40%, #FFE566, #FFA500)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>☀</div>
            <span style={{ fontSize: 18, fontWeight: 600, color: "#fff", letterSpacing: -0.3 }}>GoodHealth</span>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {["main", "clinical"].map(section => (
            <div key={section}>
              <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: "rgba(255,255,255,0.3)", padding: "0 8px 8px", marginTop: 16 }}>{section}</div>
              {NAV.filter(n => n.section === section).map(n => (
                <div key={n.id} onClick={() => setPage(n.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", color: page === n.id ? "#fff" : "rgba(255,255,255,0.65)", fontWeight: page === n.id ? 500 : 400, fontSize: 14, background: page === n.id ? SIDEBAR_ACTIVE : "transparent", marginBottom: 2, transition: "all .15s" }}>
                  <n.icon />
                  {n.label}
                  {n.badge && <span style={{ marginLeft: "auto", background: TEAL, color: "#fff", fontSize: 11, fontWeight: 600, padding: "1px 7px", borderRadius: 10 }}>{n.badge}</span>}
                </div>
              ))}
            </div>
          ))}
        </nav>
        <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: TEAL, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 600 }}>{initials}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>{user.name}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{user.role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: SURFACE, borderBottom: `1px solid ${BORDER}`, padding: "0 24px", display: "flex", alignItems: "center", gap: 16, height: 60, flexShrink: 0 }}>
          <div style={{ flex: 1, maxWidth: 400, position: "relative" }}>
            <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}><SearchIcon /></div>
            <input style={{ ...inputStyle, paddingLeft: 36, width: "100%", background: BG }} placeholder="Search patients, staff, records..." />
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
            {[MailIcon, UserIcon].map((Icon, i) => (
              <div key={i} style={{ width: 36, height: 36, borderRadius: 8, border: `1px solid ${BORDER}`, background: SURFACE, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
                <Icon />
                {i === 0 && <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, background: RED, borderRadius: "50%", border: "1.5px solid #fff" }} />}
              </div>
            ))}
            <div onClick={() => setLoggedIn(false)} style={{ fontSize: 12, color: MUTED, cursor: "pointer", padding: "4px 10px", border: `1px solid ${BORDER}`, borderRadius: 6 }}>Sign out</div>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          {pages[page]}
        </div>
      </div>
    </div>
  );
}
