// NYMO Diagnostics: interactive product screens with made-up patients.
// Behaviour lives in lib/site/behaviour.js (each block is found by its data-attribute).
// Brief rules for screens: made-up patients, never a scan, X-ray or any other medical image, and
// status or a result outside the range is always written in words with a symbol, never colour alone.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { HUB, WORKFLOW, type MockName } from "@/lib/site/content";

const CENTRE = "Linden Diagnostic Centre";
const DR = "Dr R. Haslam";
const SONO = "S. Whitfield, sonographer";
const css = (o: Record<string, string | number>) => o as CSSProperties;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar">
    <span className="app"><i aria-hidden="true">N</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);
type Tone = "ok" | "warn" | "info" | "grey";
const TONE_ICON: Record<Tone, IconName> = { ok: "check", warn: "alert", info: "history", grey: "history" };
const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span className={`pill pill-${tone}`}><Icon name={TONE_ICON[tone]} />{children}</span>;

/** Tabs: buttons and panels are paired by position (behaviour: data-tabset) */
const TabBar = ({ id, label, items }: { id: string; label: string; items: string[] }) => (
  <div className="seg" role="tablist" aria-label={label}>
    {items.map((t, i) => <button key={t} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{t}</button>)}
  </div>
);
const Panel = ({ id, i, children }: { id: string; i: number; children: ReactNode }) => (
  <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{children}</div>
);
/** Filter buttons; the rows they show carry data-s (behaviour: data-filter) */
const Filter = ({ items }: { items: [string, string][] }) => (
  <div className="seg" role="group" aria-label="Show">{items.map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
);
/** A line that can be ticked (behaviour: data-tick) */
const Tick = ({ on = false, children }: { on?: boolean; children: ReactNode }) => (
  <button type="button" className="tick-row" data-tick="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><span>{children}</span></button>
);
/** A list of ticks with a count. gate = [message when all are done, message while some are open] */
function Checks({ title, items, gate }: { title: string; items: [text: string, note: string, on: boolean][]; gate?: [open: string, shut: string] }) {
  const done = items.filter((x) => x[2]).length;
  return (
    <>
      <div className="tick-list" data-checks={gate ? "gate" : ""}>
        <p className="as-h"><span className="scr-title">{title}</span><span className="pill pill-info" data-count="">{done} of {items.length} done</span></p>
        {items.map(([t, n, on]) => <Tick key={t} on={on}>{t}<small>{n}</small></Tick>)}
      </div>
      {gate ? <p className="flag" data-gate-msg="" data-open={gate[0]} data-shut={gate[1]} role="status"><Icon name="alert" /><span>{gate[1]}</span></p> : null}
    </>
  );
}
/** A button with its confirmation beside it (behaviour: data-do) */
const Do = ({ say, icon, ghost = false, children }: { say: string; icon: IconName; ghost?: boolean; children: ReactNode }) => (
  <div className="scr-foot"><button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do={say}><Icon name={icon} /><span>{children}</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
);
const Kv = ({ rows }: { rows: [string, ReactNode][] }) => <dl className="kv rows">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const Note = ({ children = "Made-up patients." }: { children?: ReactNode }) => <p className="redact-note">{children}</p>;
const Phone = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`phone ${className}`}><div className="phone-in"><div className="phone-notch" aria-hidden="true"></div>{children}</div></div>
);

/* ---------------- 1. Test tracker: the signature element ----------------
   Five made-up requests on six stages. Choosing one shows who has it and what happens next; the full
   version can also move it on. Nothing can be shared before a clinician has signed it off. */
export const STAGES = ["Referred", "Booked", "Taken", "Report", "Signed off", "Shared"];
const STAGE_FULL = ["Referred", "Booked", "Sample or scan taken", "Report", "Signed off", "Shared"];
type Req = { n: string; t: string; at: number; s: string; tone: Tone; who: string; next: string; pin: [string, string]; steps: string[] };
const scan = ["Referral received", "Booked", "Scan done", "Report being written", "Signed off", "Shared"];
const blood = ["Request received", "Booked", "Sample at the lab", "Result received", "Signed off", "Shared"];
export const REQUESTS: Req[] = [
  { n: "Margaret Ellis", t: "Abdominal ultrasound", at: 3, s: "Report due today", tone: "info", who: SONO, next: "Report to be signed off by 16:00", pin: ["Scan done, 10:42", "Report due 16:00"], steps: scan },
  { n: "Tomasz Nowak", t: "Kidney blood test", at: 2, s: "Sample at the lab", tone: "info", who: "Laboratory", next: "Result expected tomorrow morning", pin: ["Sample taken, 09:15", "Received by the lab"], steps: blood },
  { n: "David Owens", t: "Cholesterol test", at: 3, s: "Late, not reviewed", tone: "warn", who: DR, next: "Result back two days ago, waiting for review", pin: ["Result back, Tuesday", "Waiting for review"], steps: blood },
  { n: "Priya Nair", t: "Chest X-ray", at: 1, s: "Booked, Thu 10:20", tone: "info", who: "Reception", next: "Reminder goes to the patient tomorrow", pin: ["Referral complete", "Booked in room 2"], steps: scan },
  { n: "Ruth Baker", t: "Thyroid ultrasound", at: 5, s: "Shared", tone: "ok", who: DR, next: "Patient and referrer have read the report", pin: ["Signed off, 11:30", "Shared with the GP"], steps: scan },
];
export function Tracker({ id = "tk", full = false }: { id?: string; full?: boolean }) {
  const r0 = REQUESTS[0];
  return (
    <div className={`screen tk${full ? " full" : ""}`} data-tracker="">
      <Bar app="Test tracker" meta={full ? CENTRE : "Today, 12:05"} />
      <div className="scr-body">
        <div className="tk-head" aria-hidden="true"><span>Request</span><ol>{STAGES.map((s) => <li key={s}>{s.split(" ")[0]}<span>{s.slice(s.split(" ")[0].length)}</span></li>)}</ol></div>
        <ul className="tk-list">
          {REQUESTS.map((r, i) => (
            <li key={r.n}>
              <button type="button" className="tk-row" aria-pressed={i === 0} aria-controls={`${id}-d`} data-req={JSON.stringify({ at: r.at, who: r.who, next: r.next, pin: r.pin, steps: r.steps, n: r.n })}>
                <span className="tk-n"><b>{r.n}</b><small>{r.t}</small></span>
                <span className="tk-line" style={css({ "--p": r.at / 5 })} aria-hidden="true">{STAGES.map((s, k) => <i key={s} className={k < r.at || r.at === 5 ? "on" : k === r.at ? "now" : undefined}></i>)}</span>
                <span className={`tk-s ${r.tone}`} data-tk-s="">
                  <Icon name="check" className="i-ok" /><Icon name="alert" className="i-warn" /><Icon name="history" className="i-info" /><span className="sr">Stage: </span><span data-tk-st="">{r.s}</span></span>
              </button>
            </li>
          ))}
        </ul>
        <div className="tk-d" id={`${id}-d`} aria-live="polite">
          <p><b data-tk-stage="">Step {r0.at + 1} of 6: {STAGE_FULL[r0.at]}</b><span data-tk-next="">{r0.next}</span></p>
          <p className="tk-who"><Icon name="user" /><span data-tk-who="">{r0.who}</span></p>
        </div>
        {full ? <div className="scr-foot"><button type="button" className="mini-btn" data-tk-move=""><span>Sign off the report</span><Icon name="arrow" /></button><span className="scr-sub">Only a clinician can sign off. Nothing is shared before that.</span></div> : null}
      </div>
    </div>
  );
}
/** Homepage hero: two glass notes on the photo follow the request chosen in the tracker */
export const HeroPins = () => (
  <div className="pins" aria-hidden="true">
    <span className="pin p1"><Icon name="check" /><span data-pin="0">{REQUESTS[0].pin[0]}</span></span>
    <span className="pin p2"><Icon name="history" /><span data-pin="1">{REQUESTS[0].pin[1]}</span></span>
  </div>
);
/** Product-page heroes: where this page sits in the seven steps, as a strip on the photo */
export const StepStrip = ({ step }: { step: number }) => (
  <p className="step-strip"><span><b>{WORKFLOW[step][0]}</b> Step {step + 1} of {WORKFLOW.length}</span><span className="tk-line" style={css({ "--p": step / (WORKFLOW.length - 1) })} aria-hidden="true">{WORKFLOW.map((w, k) => <i key={w[0]} className={k < step ? "on" : k === step ? "now" : undefined}></i>)}</span></p>
);

/* ---------------- 2. Connected platform: five people around one test record ---------------- */
export function PlatformHub() {
  const W = ["M100 70 L300 250", "M300 70 L300 250", "M500 70 L300 250", "M165 430 L300 250", "M435 430 L300 250"];
  return (
    <div className="plat five" data-hub="">
      <svg className="plat-lines" viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden="true">{HUB.map((h, i) => <path key={h.id} d={W[i]} data-wire="" className={i === 0 ? "on" : undefined} />)}</svg>
      {HUB.map((h, i) => <button key={h.id} type="button" className={`plat-node n${i}`} data-node="" data-line={h.line} aria-pressed={i === 0}><span className="ic"><Icon name={h.icon} /></span>{h.t}</button>)}
      <div className="plat-core"><span className="plat-tag">One test record</span><b>Margaret Ellis</b><span className="plat-tag">Abdominal ultrasound</span>
        <p data-hub-line="" aria-live="polite">{HUB[0].line}</p>
        <span className="plat-next"><Icon name="lock" />Shared after sign-off</span></div>
    </div>
  );
}

/* ---------------- 3. Centre dashboard + business report ---------------- */
const DASH: [string, [string, string, string][]][] = [
  ["Arriving today", [["10:20", "Priya Nair", "Chest X-ray, room 2"], ["10:40", "Owen Price", "Blood test, room 4"], ["11:00", "Leah Morgan", "Pelvic ultrasound, room 1"], ["11:30", "Samir Patel", "Screening package"]]],
  ["New referrals", [["08:12", "Joan Whitlock", "Ready to book"], ["09:03", "Ivor Lloyd", "Reason for test missing"], ["09:40", "Hannah Reed", "Ready to book"]]],
  ["Late results", [["2 days", "David Owens", "Back, not reviewed"], ["1 day", "Karen Stubbs", "Still at the lab"]]],
  ["To sign off", [["Today", "Margaret Ellis", "Abdominal ultrasound"], ["Today", "Colin Marsh", "Shoulder ultrasound"]]],
];
export function Dashboard() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Today" meta={CENTRE} />
      <div className="scr-body">
        <div className="dash-tiles" role="tablist" aria-label="Show">{DASH.map(([l, r], i) => <button key={l} type="button" role="tab" id={`ds-t${i}`} aria-controls={`ds-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}><b>{r.length}</b><span>{l}</span></button>)}</div>
        {DASH.map(([l, r], i) => <Panel key={l} id="ds" i={i}><table className="tbl"><caption className="sr">{l}</caption><thead className="sr"><tr><th scope="col">When</th><th scope="col">Patient</th><th scope="col">Note</th></tr></thead><tbody>{r.map((c) => <tr key={c[1]}><td>{c[0]}</td><td><b>{c[1]}</b></td><td>{c[2]}</td></tr>)}</tbody></table></Panel>)}
        <Note />
      </div>
    </div>
  );
}
const REPORT: [string, string, string, [string, number][]][] = [
  ["Tests done", "All services, both sites, by month", "", [["Aug", 412], ["Sep", 448], ["Oct", 476], ["Nov", 469], ["Dec", 431]]],
  ["Days to report", "Average days from test to signed report", "", [["Aug", 3.1], ["Sep", 2.8], ["Oct", 2.4], ["Nov", 2.5], ["Dec", 2.1]]],
  ["Late results", "Results reviewed after the due date", "", [["Aug", 19], ["Sep", 14], ["Oct", 11], ["Nov", 12], ["Dec", 7]]],
];
export function ReportScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Service report" meta="Example figures" />
      <div className="scr-body">
        <TabBar id="rp" label="Report" items={REPORT.map((r) => r[0])} />
        {REPORT.map(([k, cap, unit, rows], i) => {
          const max = Math.max(...rows.map((r) => r[1])) * 1.15;
          return <Panel key={k} id="rp" i={i}><div className="scr-sub" style={{ marginTop: 10 }}>{cap}</div>
            <ul className="bars">{rows.map(([m, v]) => <li key={m} style={css({ "--v": `${(v / max) * 100}%` })}><b>{v}{unit}</b><i aria-hidden="true"></i><span>{m}</span></li>)}</ul></Panel>;
        })}
        <Do say="Report ready to download." icon="doc" ghost>Prepare monthly report</Do>
      </div>
    </div>
  );
}

/* ---------------- 4. Referral inbox + checks before booking ---------------- */
type Row = [name: string, sub: string, mid: string, status: string, tone: Tone, filter: string];
const Rows = ({ rows }: { rows: Row[] }) => <ul className="rv">{rows.map(([n, sub, m, s, tone, f]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{sub}</small></span><span className="rv-w">{m}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>;
export const InboxScreen = () => (
  <div className="screen" data-filter="">
    <Bar app="Referral inbox" meta="5 waiting" />
    <div className="scr-body">
      <Filter items={[["all", "All"], ["m", "Missing details"], ["r", "Ready to book"]]} />
      <Rows rows={[
        ["Joan Whitlock", "Knee X-ray", "Physiotherapist, online form", "Ready to book", "ok", "r"], ["Ivor Lloyd", "Abdominal ultrasound", "GP letter, by email", "No reason given", "warn", "m"],
        ["Hannah Reed", "Pelvic ultrasound", "Consultant, portal", "Urgent, book first", "warn", "r"], ["Aled Morris", "Blood test, liver panel", "GP, online form", "Ready to book", "ok", "r"], ["Marcus Bell", "CT, sinuses", "Scanned letter", "Date of birth missing", "warn", "m"],
      ]} />
      <Do say="Sent to both referrers. Replies come back here." icon="mail">Ask for missing details</Do>
    </div>
  </div>
);
export const CheckScreen = () => (
  <div className="screen">
    <Bar app="Before you book" meta="Joan Whitlock, 67" />
    <div className="scr-body">
      <Checks title="Referral checks" items={[["Right test for the request", "Knee X-ray, left", true], ["Reason for the test given", "Pain after a fall, three weeks", true], ["Referrer’s details complete", "M. Osei, physiotherapist", true], ["Safety questions answered", "Form sent to the patient", false]]}
        gate={["All checks done. Ready to book.", "One check is still open. The booking can wait for it."]} />
      <Note>Made-up patient. Your clinical lead decides which checks apply.</Note>
    </div>
  </div>
);

/* ---------------- 5. Imaging: referral and justification record (no images, no equipment) ---------------- */
export const JustifyScreen = () => (
  <div className="screen" data-tabset="">
    <Bar app="Imaging request" meta="Priya Nair, 44" />
    <div className="scr-body">
      <TabBar id="jy" label="Request" items={["Referral", "Justification", "Report"]} />
      <Panel id="jy" i={0}><Kv rows={[["Test", "Chest X-ray"], ["Reason", "Cough for eight weeks, not improving"], ["Question", "Any cause seen on the X-ray?"], ["Referrer", "Dr L. Amin, GP"], ["Earlier tests", "None recorded"]]} /></Panel>
      <Panel id="jy" i={1}><Kv rows={[["Decision", <Pill key="p" tone="ok">Justified</Pill>], ["Practitioner", `${DR}, radiologist`], ["Recorded", "Monday, 15:20"], ["Pregnancy question", "Asked and recorded"], ["Notes", "Clinical information is enough"]]} /></Panel>
      <Panel id="jy" i={2}><Kv rows={[["Status", <Pill key="p" tone="grey">Not started</Pill>], ["Template", "Chest X-ray"], ["Reporting", DR], ["Goes to", "Dr L. Amin and the patient, after sign-off"]]} /></Panel>
      <p className="flag clear"><Icon name="shield" /><span>The practitioner makes the decision. NYMO keeps the record.</span></p>
      <Note>Made-up patient.</Note>
    </div>
  </div>
);

/* ---------------- 6. Rooms and staff ---------------- */
type Slot = [start: number, length: number, title: string, who: string, kind: string]; // half-hours from 09:00
const DIARY: [string, [string, Slot[]][]][] = [
  ["Linden Road", [
    ["Room 1", [[0, 2, "Abdomen", "M. Ellis", "a"], [2, 1, "Thyroid", "R. Baker", "a"], [4, 2, "Pelvic", "L. Morgan", "a"]]],
    ["Room 2", [[1, 1, "Knee X-ray", "J. Whitlock", "b"], [2, 2, "Chest X-ray", "P. Nair", "b"]]],
    ["Room 4", [[0, 1, "Bloods", "T. Nowak", "c"], [1, 1, "Bloods", "K. Stubbs", "c"], [3, 1, "Bloods", "O. Price", "c"], [5, 1, "Bloods", "A. Morris", "c"]]],
  ]],
  ["Station Square", [
    ["Room A", [[0, 1, "Shoulder", "C. Marsh", "a"], [2, 2, "Abdomen", "I. Lloyd", "a"]]],
    ["Room B", [[0, 3, "Screening", "S. Patel", "b"], [4, 2, "Screening", "J. Grant", "b"]]],
    ["Room C", [[1, 1, "Bloods", "H. Reed", "c"], [2, 1, "Bloods", "M. Bell", "c"]]],
  ]],
];
const T = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
export const RoomsScreen = () => (
  <div className="screen" data-tabset="">
    <Bar app="Rooms" meta="Thursday" />
    <div className="scr-body">
      <TabBar id="rm" label="Site" items={DIARY.map((d) => d[0])} />
      {DIARY.map(([site, rooms], i) => (
        <Panel key={site} id="rm" i={i}>
          <div className="rooms">
            <div className="rm-times" aria-hidden="true">{T.map((t) => <span key={t}>{t}</span>)}</div>
            {rooms.map(([room, slots]) => (
              <div className="rm" key={room}><b>{room}</b><ul>{slots.map(([s, l, t, w, k]) => <li key={t + w} className={k} style={css({ gridRow: `${s + 1} / span ${l}` })}><span className="sr">{T[s]}, </span>{t}<small>{w}</small></li>)}</ul></div>
            ))}
          </div>
        </Panel>
      ))}
      <Do say="Offered to the patient: 10:30, room 1." icon="calendar">Find the next free time</Do>
    </div>
  </div>
);

/* ---------------- 7. Structured ultrasound report (words only, no images) ---------------- */
const SCANS: [string, string, [string, string][]][] = [
  ["Abdomen", "Two small gallstones. No other finding.", [["Liver", "Normal size and texture"], ["Gallbladder", "Two small stones, wall not thickened"], ["Kidneys", "Both normal, no swelling"], ["Spleen", "Normal size"]]],
  ["Thyroid", "One small nodule, right side.", [["Right lobe", "One nodule, 6 mm"], ["Left lobe", "Normal"], ["Isthmus", "Normal"], ["Lymph nodes", "None enlarged"]]],
  ["Shoulder", "Tendon thickened, no tear seen.", [["Biceps", "Normal"], ["Supraspinatus", "Thickened, no tear seen"], ["Subscapularis", "Normal"], ["Joint", "No fluid seen"]]],
];
export const ScanReport = () => (
  <div className="screen" data-tabset="">
    <Bar app="Ultrasound report" meta="Draft" />
    <div className="scr-body">
      <TabBar id="sr" label="Template" items={SCANS.map((s) => s[0])} />
      {SCANS.map(([k, sum, rows], i) => <Panel key={k} id="sr" i={i}><Kv rows={rows} /><p className="c-text dec"><b>Summary</b> {sum}</p></Panel>)}
      <Do say={`Sent to ${DR} for sign-off.`} icon="check">Send for sign-off</Do>
      <Note>Made-up findings. Your clinical lead sets the headings.</Note>
    </div>
  </div>
);

/* ---------------- 8. Lab requests + one sample, step by step ---------------- */
export const SamplesScreen = () => (
  <div className="screen" data-filter="">
    <Bar app="Lab requests" meta="This week" />
    <div className="scr-body">
      <Filter items={[["all", "All"], ["l", "On the way"], ["x", "Needs action"]]} />
      <Rows rows={[
        ["Tomasz Nowak", "Kidney function", "Received by the lab, 14:10", "At the lab", "info", "l"], ["Karen Stubbs", "Full blood count", "Expected yesterday", "Late", "warn", "x"],
        ["Aled Morris", "Liver panel", "Courier collected, 12:30", "On the way", "info", "l"], ["Joseph Grant", "Vitamin D", "Sample too small", "Take again", "warn", "x"], ["Owen Price", "Cholesterol", `Reviewed by ${DR}`, "Reviewed", "ok", "d"],
      ]} />
      <Do say="Repeat sample booked for Joseph Grant, Friday 09:30." icon="repeat">Book the repeat sample</Do>
    </div>
  </div>
);
type Step = [title: string, when: string];
function Trail({ steps, at, cta }: { steps: Step[]; at: number; cta: string }) {
  return (
    <div data-trail="">
      <ol className="tl">{steps.map(([t, w], i) => <li key={t} className={i < at ? "done" : i === at ? "now" : undefined}><span>{t}<small>{w}</small></span></li>)}</ol>
      <div className="scr-foot"><button type="button" className="mini-btn" data-trail-next=""><span>{cta}</span><Icon name="arrow" /></button><span className="scr-sub" aria-live="polite" data-trail-live="">Step {at + 1} of {steps.length}</span></div>
    </div>
  );
}
export const SampleTrail = () => (
  <div className="screen">
    <Bar app="Sample 30714" meta="Tomasz Nowak, 58" />
    <div className="scr-body">
      <Trail at={3} cta="Move to the next step" steps={[["Request sent to the lab", "Mon 08:50, by reception"], ["Sample taken", "Mon 09:15, B. Quinn, phlebotomist"], ["Collected by courier", "Mon 12:30"], ["Received by the lab", "Mon 14:10"], ["Result imported", "Matched to the request"], ["Reviewed by a clinician", "Before anything is shared"], ["Shared with the patient", "With the clinician’s comment"]]} />
    </div>
  </div>
);

/* ---------------- 9. Results review + the list of late ones ---------------- */
const RESULTS: [string, string, string, string, Tone][] = [["Creatinine", "118 µmol/L", "59 to 104", "Above range", "warn"], ["eGFR", "58 mL/min", "Above 60", "Below range", "warn"], ["Sodium", "140 mmol/L", "133 to 146", "In range", "ok"], ["Potassium", "4.4 mmol/L", "3.5 to 5.3", "In range", "ok"]];
export const ReviewScreen = () => (
  <div className="screen">
    <Bar app="Result to review" meta="Tomasz Nowak, 58" />
    <div className="scr-body">
      <table className="tbl"><thead><tr><th scope="col">Test</th><th scope="col">Result</th><th scope="col">Lab range</th><th scope="col">Status</th></tr></thead>
        <tbody>{RESULTS.map(([t, v, r, s, tone]) => <tr key={t}><td>{t}</td><td><b>{v}</b></td><td>{r}</td><td><Pill tone={tone}>{s}</Pill></td></tr>)}</tbody></table>
      <Checks title="Clinical review" items={[["Results outside the range checked", `${DR}, today`, true], ["Comment written for the patient", "“Please book a repeat test in two weeks.”", true], ["Report signed off", "Clinician only", false]]}
        gate={["Signed off. Ready to share with the patient and referrer.", "Not signed off yet. The patient cannot see this result."]} />
      <Note>Made-up patient. Values and ranges are examples: each laboratory sets its own.</Note>
    </div>
  </div>
);
export const LateScreen = () => (
  <div className="screen" data-filter="">
    <Bar app="Open requests" meta={CENTRE} />
    <div className="scr-body">
      <Filter items={[["all", "All open"], ["l", "Late"], ["u", "Not reviewed"], ["s", "Ready to share"]]} />
      <Rows rows={[
        ["David Owens", "Cholesterol test", "Back 2 days ago", "Not reviewed", "warn", "u"], ["Karen Stubbs", "Full blood count", "Expected yesterday", "Late from the lab", "warn", "l"], ["Margaret Ellis", "Abdominal ultrasound", "Due today, 16:00", "Report in draft", "info", "o"],
        ["Leah Morgan", "Pelvic ultrasound", `Signed by ${DR}`, "Ready to share", "ok", "s"], ["Colin Marsh", "Shoulder ultrasound", "Report due yesterday", "Late report", "warn", "l"],
      ]} />
      <Do say={`Reminder sent to ${DR} and the lab.`} icon="chat">Chase what is late</Do>
    </div>
  </div>
);

/* ---------------- 10. Mobile services ---------------- */
export const RouteScreen = () => (
  <div className="screen">
    <Bar app="Thursday round" meta="B. Quinn, phlebotomist" />
    <div className="scr-body">
      <Trail at={1} cta="Finish this visit" steps={[["08:30 Mrs Whitlock, at home", "Blood test · key safe, side door"], ["09:15 Birch House care home", "Three residents · ask at reception"], ["10:40 Mr Lloyd, at home", "Blood test · dog in the garden"], ["11:30 Harcourt Joinery", "Workplace list, eight people"], ["14:00 Samples to the lab", "Drop-off before 15:00"]]} />
      <p className="flag"><Icon name="alert" /><span>10:40 has moved to 10:50. Mr Lloyd has been told.</span></p>
      <Note>Made-up visits.</Note>
    </div>
  </div>
);
export const VisitScreen = () => (
  <div className="screen">
    <Bar app="Visit record" meta="Joan Whitlock, 67" />
    <div className="scr-body">
      <Checks title="At the visit" items={[["Name and date of birth checked", "Two details confirmed", true], ["Consent recorded", "Given in person", true], ["Sample taken", "Two tubes, labelled at the visit", false], ["Next steps explained", "Results come from the clinic, after review", false]]}
        gate={["Visit complete. The clinic can see it now.", "This visit is still open."]} />
      <Note>Made-up patient.</Note>
    </div>
  </div>
);

/* ---------------- 11. Screening package ---------------- */
export const PackageScreen = () => (
  <div className="screen" data-tabset="">
    <Bar app="Screening appointment" meta="Samir Patel, 51" />
    <div className="scr-body">
      <TabBar id="pk" label="Appointment" items={["Package", "Questionnaire", "Follow-up"]} />
      <Panel id="pk" i={0}><Checks title="Tests in this package" items={[["Height, weight and blood pressure", "Recorded in room B", true], ["Blood tests", "Sample at the lab", true], ["Heart tracing (ECG)", "Booked for 11:15", false], ["Time with a clinician", "Booked for 11:45", false]]} /></Panel>
      <Panel id="pk" i={1}><Kv rows={[["Family history", "Father, heart disease at 60"], ["Medicines", "One, for blood pressure"], ["Smoking", "Stopped in 2019"], ["Would like to ask", "“Do I need to change my diet?”"]]} /></Panel>
      <Panel id="pk" i={2}><p className="c-text dec">Blood pressure a little high today. Repeat at home for a week and send us the readings. Letter to your GP, with your agreement.</p><p className="scr-sub"><Icon name="pen" className="inl" />Written by {DR} after reviewing the results</p>
        <Do say="Letter ready for the patient to read." icon="mail">Share the advice</Do></Panel>
      <Note>Made-up patient. You choose the tests in each package.</Note>
    </div>
  </div>
);

/* ---------------- 12. Corporate contracts + who sees what ---------------- */
export const CorporateScreen = () => (
  <div className="screen" data-tabset="">
    <Bar app="Harcourt Joinery" meta="Contract, 40 places" />
    <div className="scr-body">
      <TabBar id="cp" label="Contract" items={["Bookings", "Consent", "Invoice"]} />
      <Panel id="cp" i={0}><ul className="meter">{([["Places booked", 34, 40], ["Tested so far", 26, 40], ["Results shared", 21, 40]] as [string, number, number][]).map(([l, n, of]) => <li key={l}><span>{l}</span><i style={css({ "--v": `${(n / of) * 100}%` })} aria-hidden="true"></i><b>{n} of {of}</b></li>)}</ul>
        <Do say="Reminder sent to six people who have not booked." icon="chat">Remind the last six</Do></Panel>
      <Panel id="cp" i={1}><Kv rows={[["Who agrees", "Each employee, for themselves"], ["When", "Before the test, online or on the day"], ["Recorded", "34 of 34 bookings"], ["Results go to", "The employee and your clinicians"]]} /></Panel>
      <Panel id="cp" i={2}><table className="tbl"><thead><tr><th scope="col">Item</th><th scope="col">Number</th><th scope="col">Status</th></tr></thead><tbody><tr><td>Screening package</td><td>26</td><td><Pill tone="ok">Done</Pill></td></tr><tr><td>Missed appointments</td><td>2</td><td><Pill tone="grey">Not charged</Pill></td></tr></tbody></table>
        <Do say="Invoice drafted. No employee results are on it." icon="card">Draft the invoice</Do></Panel>
      <Note>Made-up employer.</Note>
    </div>
  </div>
);
const VIEWS: [string, [string, boolean][]][] = [
  ["Employer", [["Number of appointments booked", true], ["Attendance for invoicing", true], ["Test results", false], ["Questionnaire answers", false]]],
  ["Employee", [["Their own appointment", true], ["Their own results, after review", true], ["Comment from the clinician", true], ["Anyone else’s results", false]]],
  ["Your clinicians", [["Results to review", true], ["Questionnaire answers", true], ["Consent", true], ["Contract price", false]]],
];
export const ViewsScreen = () => (
  <div className="screen" data-tabset="">
    <Bar app="Who sees what" meta="One appointment" />
    <div className="scr-body">
      <TabBar id="vw" label="Seen by" items={VIEWS.map((v) => v[0])} />
      {VIEWS.map(([k, rows], i) => <Panel key={k} id="vw" i={i}><ul className="sees">{rows.map(([t, y]) => <li key={t} className={y ? "y" : "n"}><Icon name={y ? "check" : "lock"} /><span>{t}</span><b>{y ? "Can see" : "Cannot see"}</b></li>)}</ul></Panel>)}
      <Note>Example roles. You set the permissions.</Note>
    </div>
  </div>
);

/* ---------------- 13. Patient and referrer portals: one screen each ---------------- */
export function Portal() {
  return (
    <div className="portal-duo">
      <div className="browser ref-mock"><div className="browser-bar"><i></i><i></i><i></i><span>linden-centre.example/referrers</span></div>
        <div className="scr-body" data-filter="">
          <div className="as-h"><div><div className="scr-title">My referrals</div><span className="scr-sub">Dr L. Amin, GP</span></div><Filter items={[["all", "All"], ["r", "Ready to read"]]} /></div>
          <ul className="ref-list">
            {([["Ruth Baker", "Thyroid ultrasound", 5, "Report ready", "r"], ["Margaret Ellis", "Abdominal ultrasound", 3, "Report being written", "w"], ["Priya Nair", "Chest X-ray", 1, "Booked, Thursday", "w"]] as [string, string, number, string, string][]).map(([n, t, at, s, f]) => (
              <li key={n} data-s={f}><span className="tk-n"><b>{n}</b><small>{t}</small></span><span className="tk-line" style={css({ "--p": at / 5 })} aria-hidden="true">{STAGES.map((x, k) => <i key={x} className={k < at || at === 5 ? "on" : k === at ? "now" : undefined}></i>)}</span><small className="ref-s">{s}</small></li>
            ))}
          </ul>
          <Do say="New request opened, with your details filled in." icon="plus">Send a new request</Do>
        </div></div>
      <Phone>
        <div className="ph-head"><b>Linden Diagnostic Centre</b><span>Hello, Ruth</span></div>
        <div className="ph-body">
          <div className="ph-status"><Icon name="check" />Your result has been reviewed</div>
          <div className="ph-card"><div className="ph-label">Thyroid ultrasound</div><p className="scr-sub">&ldquo;One small lump that does not need treatment. We would like to look again in a year.&rdquo;</p><b className="ph-by">{DR}</b></div>
          <div className="ph-msg"><Icon name="doc" /><span><b>Full report</b><small>Also sent to your GP</small></span></div>
          <div className="ph-msg"><Icon name="calendar" /><span><b>Follow-up scan</b><small>Choose a date from October</small></span></div>
          <button type="button" className="mini-btn ph-btn" data-do="Sent. We reply in working hours."><Icon name="chat" /><span>Message the team</span></button>
          <p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p>
        </div>
      </Phone>
    </div>
  );
}
export const BookingScreen = () => (
  <div className="screen" data-booking="">
    <Bar app="Book a test" meta="Patient view" />
    <div className="scr-body">
      <div className="ph-label">1. Test</div>
      <div className="opts" role="group" aria-label="Test">{[["Thyroid ultrasound", "30 minutes"], ["Vitamin D blood test", "10 minutes"], ["Chest X-ray", "Needs a referral"]].map(([t, n], i) => <button key={t} type="button" data-test={t} data-ref={i === 2 ? "1" : undefined} aria-pressed={i === 0}><b>{t}</b><small>{n}</small></button>)}</div>
      <div className="ph-label">2. Time on Thursday</div>
      <div className="opts times" role="group" aria-label="Time">{["09:30", "11:00", "14:30", "16:00"].map((t, i) => <button key={t} type="button" data-time={t} aria-pressed={i === 1}>{t}</button>)}</div>
      <p className="c-text dec" data-bk-out="" aria-live="polite">Thyroid ultrasound, Thursday at 11:00. Pay online when you confirm.</p>
      <Do say="Booked. Confirmation sent." icon="card">Confirm and pay</Do>
      <Note>Example booking page. You choose which tests can be booked online.</Note>
    </div>
  </div>
);

/* ---------------- 14. AI reporting: dictated findings beside the structured report ---------------- */
const DICT: [string, string, string, string][] = [
  ["1", "liver looks normal, size and texture both fine", "Liver", "Normal size and texture."],
  ["2", "gallbladder has two small stones, wall isn’t thickened", "Gallbladder", "Two small stones. The wall is not thickened."],
  ["3", "both kidneys normal, no swelling", "Kidneys", "Both normal. No swelling."],
  ["4", "so just the gallstones, back to the GP to discuss", "Summary", "Two gallstones. Back to the GP to discuss."],
];
export function AiReport() {
  return (
    <div className="ai2" data-ai="">
      <div className="screen ai-doc">
        <Bar app="Dictated findings" meta="0:38" />
        <div className="scr-body">
          <div className="wave-mark" aria-hidden="true">{[5, 9, 14, 8, 18, 12, 22, 15, 9, 17, 24, 13, 19, 8, 14, 21, 11, 16, 7, 12, 18, 9, 6].map((h, i) => <i key={i} style={{ height: h }}></i>)}</div>
          <div className="letter">{DICT.map(([k, said]) => <p key={k} data-line={k}>&ldquo;{said}&rdquo;</p>)}</div>
          <p className="scr-sub"><Icon name="user" className="inl" />Spoken by {SONO}</p>
        </div>
      </div>
      <div className="screen ai-final">
        <Bar app="Abdominal ultrasound" meta="Margaret Ellis" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Structured report</div><span className="pill pill-ok" data-ai-state="">Signed off</span></div>
          <div className="letter rep">{DICT.map(([k, , h, t]) => <p key={k} data-line={k}><b>{h}</b>{t}</p>)}</div>
          <div className="stamp" data-approved=""><Icon name="shield" /><div><b>Signed off by {DR}</b><small><span data-approved-time="">Today, 15:10</span> · checked and approved</small></div><button type="button" className="mini-btn ghost" data-ai-reset="">Try the sign-off</button></div>
          <div className="ai-tools" hidden data-ai-wait=""><button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Sign off report</span></button><span className="scr-sub">Nothing is shared until a clinician signs.</span></div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 15. Audit trail (security page) ---------------- */
export const AccessScreen = () => (
  <div className="screen" data-filter="">
    <Bar app="Audit trail" meta="Abdominal ultrasound, M. Ellis" />
    <div className="scr-body">
      <Filter items={[["all", "All"], ["v", "Viewed"], ["c", "Changed"], ["s", "Shared"]]} />
      <table className="tbl"><thead><tr><th scope="col">Time</th><th scope="col">What happened</th><th scope="col">Who</th></tr></thead>
        <tbody>{([["15:12", "Shared with patient and GP", DR, "s"], ["15:10", "Report signed off", DR, "c"], ["14:52", "Report viewed", DR, "v"], ["11:04", "Draft report saved", "S. Whitfield", "c"], ["10:42", "Scan recorded", "S. Whitfield", "c"], ["10:15", "Record opened", "Reception", "v"]] as string[][]).map(([t, w, p, s]) => <tr key={t} data-s={s}><td>{t}</td><td>{w}</td><td>{p}</td></tr>)}</tbody></table>
      <Note>Made-up patient and staff.</Note>
    </div>
  </div>
);

export const MOCKS: Record<MockName, () => ReactNode> = {
  tracker: () => <Tracker full />, dash: Dashboard, report: ReportScreen, inbox: InboxScreen, check: CheckScreen, justify: JustifyScreen, rooms: RoomsScreen,
  scanreport: ScanReport, samples: SamplesScreen, trail: SampleTrail, review: ReviewScreen, late: LateScreen, route: RouteScreen, visit: VisitScreen,
  package: PackageScreen, corporate: CorporateScreen, views: ViewsScreen, portal: Portal, booking: BookingScreen, ai: AiReport, access: AccessScreen,
};
/** The portals and the side-by-side report sit flat; every other screen floats on the 3D stage */
export const UNSTAGED = new Set<MockName>(["portal", "ai"]);
