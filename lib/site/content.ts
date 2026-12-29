// NYMO Diagnostics: site settings, menus, page data and approved copy.
// Homepage copy is from the handover brief. Inner pages are written from the brief's sitemap and
// feature notes until their own copy arrives (brief: "Copy for the other 14 pages follows separately").
// Content rules (brief): software only, never a diagnostic service.
//  - Imaging: never say or show that NYMO stores, views or sends medical images, or connects to imaging
//    equipment. The software helps record the referral and justification; it never decides who is scanned.
//  - Screening and tests: say "tests", "results" and "reports", always reviewed by the provider's
//    clinicians. No claims about diagnosis or prevention.
// `npm run check:words` tests all of this on the built pages.
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type Feature = [icon: IconName, title: string, text: string];
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName =
  | "tracker" | "dash" | "report" | "inbox" | "check" | "justify" | "rooms" | "scanreport" | "samples" | "trail"
  | "review" | "late" | "route" | "visit" | "package" | "corporate" | "views" | "portal" | "booking" | "ai" | "access";
export type Block = { h2: string; p: string[]; ticks?: string[]; callout?: string; mock: MockName };
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string; step: number;
  main: Block; features: { h2: string; items: Feature[] }; second?: Block; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Diagnostics",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://www.nymodiagnostics.co.uk", // brief: availability to be checked
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  topline: "For diagnostic centres and testing providers",
  strap: "Software for independent diagnostic and testing providers.",
  notice: "NYMO provides software to healthcare organisations. We do not offer scans, blood tests or health checks, or explain results. If you are a patient, please contact the provider who carried out your test, or your GP.",
};

// Footer column 6. No link yet = the site is not confirmed as live, so there is never a dead link.
export const SUITE: [string, string | null][] = [
  ["NYMO Men’s Health", null],
  ["NYMO Private GP", null],
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets
export const NAV: NavGroup[] = [
  {
    id: "services", label: "Services",
    promo: { title: "One record for every test", text: "Scans, samples and screening follow the same path, from request to result.", href: "/diagnostic-centre-software/", cta: "Explore the platform" },
    items: [
      ["Diagnostic centres", "/diagnostic-centre-software/", "Bookings, records, rooms, staff, payments and reporting"],
      ["Diagnostic imaging", "/diagnostic-imaging-software/", "Referral details, justification records, reports and results"],
      ["Ultrasound clinics", "/ultrasound-clinic-software/", "Scan types, sonographer diaries and reporting templates"],
      ["Blood testing and phlebotomy", "/blood-testing-phlebotomy-software/", "Lab requests, sample tracking and results import"],
      ["Health screening", "/health-screening-software/", "Packages, questionnaires, results and follow-up advice"],
    ],
  },
  {
    id: "workflow", label: "Workflow",
    promo: { title: "Nothing waits unseen", text: "Every request stays open until its result has been received, reviewed and shared.", href: "/results-diagnostic-reporting/", cta: "See results and reporting" },
    items: [
      ["Referral management", "/diagnostic-referral-management/", "Receive, check, prioritise and book every referral"],
      ["Results and reporting", "/results-diagnostic-reporting/", "Review, sign-off, sharing and abnormal results"],
      ["AI documentation", "/ai-documentation-reporting/", "Dictated findings drafted into a report for your clinician"],
    ],
  },
  {
    id: "growth", label: "Reach and Growth",
    promo: { title: "Take testing to where people are", text: "Homes, workplaces and referrers, all working from the same record.", href: "/mobile-diagnostic-services/", cta: "See mobile services" },
    items: [
      ["Mobile diagnostic services", "/mobile-diagnostic-services/", "Routes, home and workplace visits, and work on the move"],
      ["Corporate diagnostic services", "/corporate-diagnostic-services/", "Employer contracts, group bookings, consent and invoices"],
      ["Patient and referrer portals", "/patient-referrer-portals/", "Booking, results and reports for patients and referrers"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs. 0-9: brief section 14, in order (the homepage shows these). 10 on: product pages only.
// Answers may contain links (trusted copy).
export const HOME_FAQS = 10;
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Diagnostics?", "It is software for UK independent diagnostic and testing providers. It covers referrals, bookings, lab requests, results, reports, portals and payments."],
  ["Does NYMO provide tests or read results?", "No. NYMO is a software company. Our customers carry out the tests, and their clinicians review and report the results."],
  ["Which laboratories can you connect to?", "NYMO supports electronic requests and results. Where a lab cannot connect, results can be emailed in or uploaded. Tell us which lab you use and we will check."],
  ["Can it store or display medical images?", "Please ask us about the current position. We will explain how NYMO works alongside your imaging system."],
  ["Can it support ultrasound reporting?", "Yes. You can set up templates for each scan type and dictate findings into them."],
  ["Can it help with IR(ME)R records?", "You can keep the referral and justification with the patient’s record. Your organisation remains responsible for its IR(ME)R procedures."],
  ["Does it work for mobile services?", "Yes. Staff can see their visits and update records on the move."],
  ["Can we sell screening to employers?", "You can manage corporate contracts, group bookings and invoices. Individual results stay confidential to the patient and your clinicians."],
  ["How is patient data protected?", "Data is held in the UK, access is controlled by role and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "The price depends on your services, sites and team size. <a href=\"/book-a-demo/\" data-intent=\"quote\">Request a quote</a> and we will explain the options."],
  // product pages
  ["Does the software decide who can have a scan?", "No. It keeps the referral, the clinical information and the justification together. Your referrers, practitioners and operators make every decision."],
  ["What happens when a result is outside the range?", "It is marked in words with a symbol, never by colour alone, and waits for a clinician to review it. What happens next is their decision."],
  ["Does the AI read scans or interpret results?", "No. NYMO Smart AI turns dictated findings into a draft report. Your clinician checks the wording and signs it off before anything is shared."],
  ["Can a patient see a result before it has been reviewed?", "No. Results and reports are shared only after a clinician at your organisation has signed them off."],
  ["Can we run several sites and rooms?", "Yes. You can book by test type, room, clinician and site, and see how each site is doing in your reports."],
  ["Can referrers send requests online?", "Yes. A referring clinician can send a request, follow its progress and read the report once it has been signed off."],
  ["What does an employer see?", "Bookings, attendance and invoices for the contract. Employers do not see anyone’s results."],
];

// Test workflow (brief section 5): seven steps. Third value = who it involves.
export const WORKFLOW: [title: string, text: string, who: string][] = [
  ["Refer", "Receive the request, with the reason for the test and the referrer’s details.", "Referrer and reception"],
  ["Check", "Confirm the right test, the clinical information and any justification needed.", "Clinical team"],
  ["Book", "Offer a time, a room, a clinician or a mobile visit.", "Reception and patient"],
  ["Test", "Record attendance, consent, the sample or the scan.", "Sonographer, phlebotomist or radiographer"],
  ["Result", "Import lab results or write the report.", "Lab or reporting clinician"],
  ["Review", "A clinician checks the result and signs it off.", "Clinician"],
  ["Share", "Send it to the patient and referrer, and arrange any follow-up.", "Patient and referrer"],
];

/* ---------- real-life photos ----------
   Brief: "Photos of reception, sonographers and phlebotomists at work, with no readable screens or labels".
   Avoid real scans or X-rays, glowing bodies, DNA, tubes of blood, needles and worried people.
   Files: public/images, credits: public/images/CREDITS.md. A photo that is not there yet is left out. */
const PH = {
  reception: ["front-desk-welcome", "A receptionist smiles as she helps someone at the front desk"],
  scanner: ["scanner-room", "A radiographer talks to a patient lying ready for a scan"],
  probe: ["ultrasound-probe", "A sonographer holds an ultrasound probe beside the controls"],
  lab: ["laboratory-microscope", "A scientist in a white coat looks through a microscope"],
  mobile: ["packing-for-visits", "A nurse in blue scrubs packs a kit bag beside a window"],
  screening: ["blood-pressure-check", "A nurse takes a woman’s blood pressure in a quiet room"],
  referral: ["typing-up-a-referral", "A clinician types at a desk with a stethoscope beside the keyboard"],
  results: ["reviewing-together", "Two clinicians look over a result together on a tablet"],
  portal: ["checking-at-home", "An older man smiles as he reads his phone at home"],
  corporate: ["agreeing-a-contract", "Two women shake hands across an office desk"],
  phone: ["calling-the-referrer", "A doctor talks on the phone beside a laptop"],
  access: ["door-reader", "A card reader glows on a concrete wall near a closed door"],
  planning: ["planning-table", "Four colleagues plan around a wooden table"],
} satisfies Record<string, PhotoRef>;

export const HERO_PHOTO: PhotoRef = ["hero-scan-room", "A clinician in a white coat chats with a smiling patient sitting on the couch before a test"];
export const HOME_PHOTO: PhotoRef = PH.planning;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/diagnostic-centre-software/": PH.reception, "/diagnostic-referral-management/": PH.referral,
  "/diagnostic-imaging-software/": PH.scanner, "/ultrasound-clinic-software/": PH.probe,
  "/blood-testing-phlebotomy-software/": PH.lab, "/mobile-diagnostic-services/": PH.mobile,
  "/health-screening-software/": PH.screening, "/results-diagnostic-reporting/": PH.results,
  "/patient-referrer-portals/": PH.portal, "/corporate-diagnostic-services/": PH.corporate,
  "/ai-documentation-reporting/": PH.phone, "/security-compliance-integrations/": PH.access,
};

// Connected platform diagram (brief section 3): five people around one test record
export const HUB: { id: string; icon: IconName; t: string; line: string }[] = [
  { id: "referrer", icon: "mail", t: "Referrer", line: "Sent the request on Monday, with the reason for the test" },
  { id: "reception", icon: "calendar", t: "Reception", line: "Booked for Thursday at 10:20, room 2" },
  { id: "patient", icon: "user", t: "Patient", line: "Form and consent completed, reminder sent" },
  { id: "clinician", icon: "pen", t: "Clinician", line: "Report ready to check and sign off" },
  { id: "lab", icon: "clipboard", t: "Lab", line: "Sample received, result expected tomorrow" },
];

// Who we support (brief section 4): four equal cards, no icons
export const AUDIENCES: Card[] = [
  { t: "Diagnostic centres", p: "Run several types of test, rooms and teams from one system.", l: ["Diagnostic centres", "/diagnostic-centre-software/"], img: PH.reception },
  { t: "Imaging and ultrasound clinics", p: "Manage referrals, scan diaries, reporting templates and results.", l: ["Ultrasound clinics", "/ultrasound-clinic-software/"], img: PH.probe },
  { t: "Blood testing and screening", p: "Send lab requests, track samples and review results before they are shared.", l: ["Blood testing and phlebotomy", "/blood-testing-phlebotomy-software/"], img: PH.lab },
  { t: "Mobile services", p: "Plan visits to homes and workplaces, and work from the same record on the road.", l: ["Mobile diagnostic services", "/mobile-diagnostic-services/"], img: PH.mobile },
];

// Platform features (brief section 6): six cards, each with one line icon
export const FEATURES: Card[] = [
  { icon: "folder", t: "Referral inbox", p: "See new referrals, missing information and requests waiting to be booked.", l: ["Referral management", "/diagnostic-referral-management/"] },
  { icon: "calendar", t: "Diaries and rooms", p: "Book by test type, room, clinician and site.", l: ["Diagnostic centres", "/diagnostic-centre-software/"] },
  { icon: "clipboard", t: "Lab requests", p: "Send requests electronically and follow each sample from collection to result.", l: ["Blood testing and phlebotomy", "/blood-testing-phlebotomy-software/"] },
  { icon: "form", t: "Report templates", p: "Use structured templates for each scan or test type.", l: ["Results and reporting", "/results-diagnostic-reporting/"] },
  { icon: "card", t: "Online booking and payment", p: "Let patients book and pay for appropriate tests online.", l: ["Patient and referrer portals", "/patient-referrer-portals/"] },
  { icon: "chart", t: "Business reporting", p: "See volumes, waiting times, late results and income by service and site.", l: ["Diagnostic centres", "/diagnostic-centre-software/"] },
];

export const SECURITY: { t: string; p: string }[] = [
  { t: "Controlled access", p: "Role-based permissions decide who sees results, reports and payment details." },
  { t: "Clear audit trail", p: "See who requested, reviewed, signed off or shared each result, and when." },
  { t: "UK data hosting", p: "Patient data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
  { t: "Clinical safety", p: "DCB0129 clinical safety documentation, with support for your own DCB0160 duties." },
];

// Implementation (brief section 13)
export const SETUP: [title: string, text: string][] = [
  ["Plan", "We map your tests, sites, rooms, labs and referrers."],
  ["Configure", "We set up your test types, forms, report templates and user roles."],
  ["Move and train", "We help import patient records and train each team."],
  ["Go live", "You start testing with UK-based support on hand."],
];

// Trust strip (brief section 2): the marks alone, each linking to the Security page
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Appointments, records and consultations after a result.", "Cl", true],
  ["NYMO Smart AI", "Reports and letters drafted for clinician approval.", "AI", false],
  ["NYMO Workforce", "Staff records, training and competencies.", "Wf", false],
  ["NYMO Pay", "Online payments and corporate invoicing.", "Pay", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there)
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["Laboratory connections", "laboratory"], ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"],
  ["Stripe", "stripe"], ["Xero", "xero"], ["QuickBooks", "quickbooks"],
];

export const PORTAL_LIST = ["Patients book, complete forms and see approved results", "Referrers send requests and follow progress", "Reports are shared only after clinical sign-off", "Patients can message your team or book a follow-up"];

/* Inner pages (sitemap 2-12). Built from the shared parts: short hero, problem, workflow with
   screens, feature cards, related pages, FAQs, final call to action.
   `step` = which workflow step opens first. `mock` = which interactive screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/diagnostic-centre-software/", group: "Services", h1: "Diagnostic centre management software",
    title: "Diagnostic Centre Management Software | NYMO Diagnostics",
    meta: "Diagnostic centre management software for UK providers. Run bookings, records, rooms, staff, payments and reporting for every test from one system.",
    lead: "Bookings, records, rooms, staff, payments and reporting for every type of test, on one platform.",
    step: 2,
    main: {
      h2: "One view of a busy day",
      p: ["Most centres grow one test at a time. Ultrasound has a diary, bloods have a spreadsheet and X-ray referrals live in an inbox. Nobody can see the whole day.", "NYMO puts every service on one system. Reception sees who is arriving, clinicians see what needs reading and managers see what is running late."],
      ticks: ["Every service, room and site in one diary", "One record for each patient, whatever the test", "New referrals and late results on the same screen"],
      mock: "dash",
    },
    features: {
      h2: "Everything your centre runs on", items: [
        ["calendar", "Bookings", "Offer times by test type, room, clinician and site, with reminders for patients."],
        ["record", "Patient records", "Referrals, forms, consent, results and letters kept together."],
        ["clinic", "Rooms and sites", "Match each test to a suitable room, and see where there is space."],
        ["users", "Staff", "Connect with NYMO Workforce for staff records, training and competencies."],
        ["card", "Payments", "Take online payments and send invoices with NYMO Pay."],
        ["chart", "Reporting", "See volumes, waiting times, late results and income."],
      ],
    },
    second: {
      h2: "Know how each service is doing", p: ["You should not need three exports to find out how long patients wait. See tests done, days to report and late results by service and site, then share the figures with your team."],
      mock: "report",
    },
    related: ["/diagnostic-referral-management/", "/results-diagnostic-reporting/", "/patient-referrer-portals/"], faqs: [0, 14, 2, 9],
  },
  {
    slug: "/diagnostic-referral-management/", group: "Workflow", h1: "Diagnostic referral management",
    title: "Diagnostic Referral Management Software | NYMO",
    meta: "Diagnostic referral management software for UK centres. Receive, check, prioritise and book each referral, and chase missing information early.",
    lead: "Receive, check, prioritise and book every referral, with the right information in place before the test.",
    step: 0,
    main: {
      h2: "A referral is a promise to someone",
      p: ["Referrals arrive by email, by post, by phone and through a form. Some are missing a date of birth, some the reason for the test. Each one has a patient waiting behind it.", "NYMO brings them into one inbox. Your team can see what is new, what is incomplete and what is ready to book."],
      ticks: ["One inbox for every referral, however it arrives", "Missing details asked for before the appointment", "Urgent requests marked and seen first"],
      mock: "inbox",
    },
    features: {
      h2: "From received to booked", items: [
        ["folder", "One inbox", "Online requests, emails and uploaded letters in one list."],
        ["search", "Missing information", "See at once what a referral lacks, and ask the referrer for it."],
        ["alert", "Priority", "Your clinical team sets the priority, and the list follows it."],
        ["form", "Referral forms", "Ask the right questions for each type of test."],
        ["calendar", "Straight to booking", "Offer the patient a time from the referral itself."],
        ["chat", "Referrer updates", "Let referrers see progress without calling your desk."],
      ],
    },
    second: {
      h2: "The right information before the test", p: ["A missing detail is easy to fix on Monday and hard to fix when the patient is in the room. Check the reason for the test, the referrer’s details and any safety questions before you book."],
      mock: "check",
    },
    related: ["/diagnostic-imaging-software/", "/patient-referrer-portals/", "/results-diagnostic-reporting/"], faqs: [15, 5, 10, 8],
  },
  {
    slug: "/diagnostic-imaging-software/", group: "Services", h1: "Diagnostic imaging software",
    title: "Diagnostic Imaging Clinic Software UK | NYMO Diagnostics",
    meta: "Practice management software for diagnostic imaging clinics. Keep referral details, justification records, reports and results on one patient record.",
    lead: "Referral details, justification records, reports and results for imaging services, kept on the patient’s record.",
    step: 1,
    main: {
      h2: "The paperwork around the scan, in order",
      p: ["For X-ray, CT and other tests that use ionising radiation, the referrer supplies clinical information and a practitioner justifies each exposure. That record matters as much as the report.", "NYMO is a practice management and reporting system. It helps you record the referral and the justification, then follow the report through to sign-off."],
      ticks: ["Referral, clinical information and referrer in one place", "Who justified the test, and when, on the record", "Report, sign-off and sharing on the same trail"],
      callout: "NYMO is not an imaging system and does not decide who can be scanned. Your organisation remains responsible for its IR(ME)R procedures.",
      mock: "justify",
    },
    features: {
      h2: "Built around your imaging team", items: [
        ["clipboard", "Referral details", "The test asked for, the reason and the question to answer."],
        ["shield", "Justification record", "Keep the practitioner’s name, decision and time with the request."],
        ["calendar", "Scan diaries", "Book by room, radiographer and length of test."],
        ["form", "Report templates", "A clear structure for each type of examination."],
        ["check", "Sign-off", "Reports stay in draft until a qualified clinician signs them."],
        ["mail", "Report to the referrer", "Share the signed report through the portal or by secure letter."],
      ],
    },
    second: {
      h2: "See where every request has got to", p: ["Is it booked? Has the report been written? Has anyone told the referrer? Follow each request on one line, and move it on when the work is done."],
      mock: "tracker",
    },
    related: ["/ultrasound-clinic-software/", "/diagnostic-referral-management/", "/ai-documentation-reporting/"], faqs: [3, 5, 10, 12],
  },
  {
    slug: "/ultrasound-clinic-software/", group: "Services", h1: "Ultrasound clinic software",
    title: "Ultrasound Clinic Software UK | NYMO Diagnostics",
    meta: "Ultrasound clinic software for UK providers. Set up scan types, sonographer diaries and reporting templates, and share signed reports securely.",
    lead: "Scan types, sonographer diaries, reporting templates and results, in one place for your ultrasound clinic.",
    step: 4,
    main: {
      h2: "A clear report, while the scan is still fresh",
      p: ["Sonographers often finish a list and then start on the reports. By then the details of the first scan are an afternoon old.", "In NYMO, each scan type opens its own template. Findings can be typed or dictated between patients, and the report waits for sign-off with the referral beside it."],
      ticks: ["A template for each scan type", "Findings typed or dictated into the right section", "Signed reports shared with the patient and referrer"],
      mock: "scanreport",
    },
    features: {
      h2: "Made for scan lists", items: [
        ["calendar", "Scan types", "Set the length, room, price and preparation notes for each scan."],
        ["user", "Sonographer diaries", "See who is scanning, where and for how long."],
        ["chat", "Preparation messages", "Tell patients how to prepare, in plain words, before they travel."],
        ["form", "Reporting templates", "Your headings and your wording, the same for every sonographer."],
        ["check", "Second opinions", "Pass a report to a colleague and keep both names on the record."],
        ["card", "Booking and payment", "Let patients book suitable scans and pay online."],
      ],
    },
    second: {
      h2: "Rooms and sonographers, side by side", p: ["A gap in one room and a queue in another is usually a diary problem. Compare rooms, sites and sonographers on one screen before you offer a time."],
      mock: "rooms",
    },
    related: ["/diagnostic-imaging-software/", "/ai-documentation-reporting/", "/patient-referrer-portals/"], faqs: [4, 3, 12, 13],
  },
  {
    slug: "/blood-testing-phlebotomy-software/", group: "Services", h1: "Blood testing and phlebotomy software",
    title: "Blood Test and Phlebotomy Clinic Software | NYMO",
    meta: "Blood test and phlebotomy clinic software. Send lab requests, track each sample from collection to result, and review results before sharing.",
    lead: "Lab requests, sample tracking and results import, with every result reviewed by your clinicians before it is shared.",
    step: 3,
    main: {
      h2: "Know where each sample is",
      p: ["A sample passes through several hands: the phlebotomist, the courier, the lab. If one goes missing, you want to know today, not when the patient calls next week.", "NYMO follows each sample from collection to result. Your team can see what has been sent, what has arrived and what has to be taken again."],
      ticks: ["Requests sent electronically or printed for the lab", "Each sample followed from collection to result", "Repeat samples arranged from the same screen"],
      mock: "samples",
    },
    features: {
      h2: "For phlebotomy rooms and testing clinics", items: [
        ["clipboard", "Lab requests", "Choose tests or a panel, and send the request with the right details."],
        ["search", "Sample tracking", "Collected, sent, received or rejected, with a time for each."],
        ["link", "Results import", "Electronic results where your lab connects. If not, email or upload them."],
        ["alert", "Outside the range", "Marked in words and with a symbol, using the lab’s own range."],
        ["check", "Clinical review", "A clinician at your clinic reviews results before they are released."],
        ["repeat", "Repeat tests", "Book the next sample while you are looking at the last one."],
      ],
    },
    second: {
      h2: "One sample, step by step", p: ["Each step has a time and a name beside it. If a sample is held up, your team can see where it stopped and who to call."],
      mock: "trail",
    },
    related: ["/results-diagnostic-reporting/", "/mobile-diagnostic-services/", "/health-screening-software/"], faqs: [2, 11, 13, 1],
  },
  {
    slug: "/mobile-diagnostic-services/", group: "Reach and Growth", h1: "Software for mobile diagnostic services",
    title: "Mobile Diagnostic Services Software | NYMO Diagnostics",
    meta: "Software for mobile diagnostic services. Plan routes, home and workplace visits, and let staff update the same patient record on the move.",
    lead: "Plan routes and visits to homes and workplaces, and work from the same record on the road.",
    step: 2,
    main: {
      h2: "The day’s visits in the right order",
      p: ["Mobile teams start early and rarely see the office. A changed address or a late cancellation can cost an hour.", "NYMO gives each member of staff their visits, addresses and requests for the day. When something changes at the desk, it changes on their screen."],
      ticks: ["Home, care home and workplace visits in one plan", "Address, access notes and request on each visit", "Attendance, consent and samples recorded at the door"],
      mock: "route",
    },
    features: {
      h2: "Ready for the road", items: [
        ["layout", "Route planning", "Put visits in a sensible order, and see travel time between them."],
        ["mobile", "Records on the move", "See the request and update the record from a tablet or phone."],
        ["form", "Consent at the visit", "Record consent and answers to safety questions as you go."],
        ["box", "Samples", "Log each sample as it is taken, and follow it to the lab."],
        ["users", "Workplace days", "Run a list of short appointments at an employer’s site."],
        ["chat", "On-the-way messages", "Let the patient know when to expect you."],
      ],
    },
    second: {
      h2: "At the door, not back at the desk", p: ["Notes written up in the evening are easy to get wrong. Record who attended, what they agreed to and which sample was taken before you leave for the next visit."],
      mock: "visit",
    },
    related: ["/blood-testing-phlebotomy-software/", "/corporate-diagnostic-services/", "/diagnostic-centre-software/"], faqs: [6, 7, 2, 8],
  },
  {
    slug: "/health-screening-software/", group: "Services", h1: "Health screening software",
    title: "Health Screening Software for UK Providers | NYMO",
    meta: "Health screening software for UK providers. Set up packages and questionnaires, review results with your clinicians and record follow-up advice.",
    lead: "Packages, questionnaires, results and follow-up advice, with every result reviewed by your clinicians.",
    step: 0,
    main: {
      h2: "Many small tests, one organised appointment",
      p: ["A screening appointment can include a questionnaire, measurements, blood tests and a conversation. Each part produces something that has to be kept, checked and explained.", "NYMO holds the package together. Your team can see what has been done, what is still at the lab and what a clinician needs to review."],
      ticks: ["Packages with the tests you choose to offer", "Questionnaires completed before the visit", "Follow-up advice recorded by a clinician"],
      callout: "Your clinicians decide which tests are suitable, review the results and give any advice. NYMO keeps the record.",
      mock: "package",
    },
    features: {
      h2: "Run the service, not the paperwork", items: [
        ["box", "Packages", "Group tests, set a price and say clearly what is and is not included."],
        ["form", "Questionnaires", "Ask about history, medicines and lifestyle before the appointment."],
        ["calendar", "Appointments", "Book the room, the staff and the length each package needs."],
        ["chart", "Results together", "Measurements and lab results on one page for the clinician."],
        ["mail", "Follow-up letters", "Explain results in plain English, after a clinician has reviewed them."],
        ["users", "Employer groups", "Offer packages to employers while results stay private."],
      ],
    },
    second: {
      h2: "Results are reviewed before they are shared", p: ["A number on its own can confuse or worry people. Your clinicians check each result, add a comment and decide whether the patient needs to be called first."],
      mock: "review",
    },
    related: ["/corporate-diagnostic-services/", "/blood-testing-phlebotomy-software/", "/patient-referrer-portals/"], faqs: [1, 13, 7, 11],
  },
  {
    slug: "/results-diagnostic-reporting/", group: "Workflow", h1: "Laboratory results and diagnostic reporting",
    title: "Diagnostic Reporting and Lab Results Software | NYMO",
    meta: "Diagnostic reporting and lab results software. Review, sign off and share every report, and find late or abnormal results before they are missed.",
    lead: "Review, sign off and share every result, and find the late and abnormal ones first.",
    step: 5,
    main: {
      h2: "A result is only useful once someone has read it",
      p: ["Results arrive all day, from different places. The worry is never the one on your screen. It is the one nobody has opened.", "In NYMO, a request stays open until its result has been received, reviewed and shared. Results outside the lab’s range are marked in words, and the clinician’s comment goes with them."],
      ticks: ["Every open request visible until it is finished", "Outside the range shown in words with a symbol", "Sharing held back until a clinician signs off"],
      mock: "review",
    },
    features: {
      h2: "From received to shared", items: [
        ["folder", "Results inbox", "New results in one list, matched to the request they belong to."],
        ["alert", "Late and unreviewed", "See what is overdue, and who it is waiting for."],
        ["form", "Structured reports", "Templates for each scan or test type, so nothing is left out."],
        ["check", "Sign-off", "The clinician’s name and the time are kept with every report."],
        ["mail", "Sharing", "Release to the patient, the referrer or both."],
        ["history", "Changes on record", "If a report is corrected, both versions are kept."],
      ],
    },
    second: {
      h2: "Follow every request to the end", p: ["Choose a request to see where it is, who has it and what happens next. It leaves the list only when the result has been shared."],
      mock: "tracker",
    },
    related: ["/ai-documentation-reporting/", "/blood-testing-phlebotomy-software/", "/patient-referrer-portals/"], faqs: [11, 13, 2, 1],
  },
  {
    slug: "/patient-referrer-portals/", group: "Reach and Growth", h1: "Patient and referrer portals",
    title: "Patient and Referrer Portals for Diagnostics | NYMO",
    meta: "Patient and referrer portals for diagnostic providers. Patients book and see approved results. Referrers send requests and read signed reports.",
    lead: "Booking, results and reports for patients, GPs and other referrers, in one secure place to check.",
    step: 6,
    main: {
      h2: "Fewer calls that start with “Is it ready yet?”",
      p: ["Patients want to know when their results are ready. Referrers want the report without chasing. Both of them ring the same desk.", "Give each of them a secure place to look. They see what has been approved for them, and your team gets the phone line back."],
      ticks: PORTAL_LIST,
      mock: "portal",
    },
    features: {
      h2: "Two views, one record", items: [
        ["calendar", "Online booking", "Patients choose a suitable test, a place and a time."],
        ["form", "Forms at home", "Questions and consent completed before they arrive."],
        ["check", "Approved results", "Patients see a result with your clinician’s comment, once it is signed off."],
        ["mail", "Online requests", "Referrers send the request with the information you need."],
        ["search", "Progress", "Referrers can see booked, tested, reported and shared."],
        ["lock", "Private by default", "Each person sees only their own patients or their own record."],
      ],
    },
    second: {
      h2: "Book and pay for suitable tests", p: ["You choose which tests can be booked online and which need a referral first. Patients see the price, the preparation and what happens to their results before they pay."],
      mock: "booking",
    },
    related: ["/diagnostic-referral-management/", "/results-diagnostic-reporting/", "/corporate-diagnostic-services/"], faqs: [13, 15, 8, 1],
  },
  {
    slug: "/corporate-diagnostic-services/", group: "Reach and Growth", h1: "Corporate diagnostic services",
    title: "Corporate Diagnostic Services Software | NYMO",
    meta: "Software for corporate diagnostic services. Manage employer contracts, group bookings, consent and invoices, while results stay private.",
    lead: "Employer contracts, group bookings, consent and invoicing, with each employee’s results kept private.",
    step: 2,
    main: {
      h2: "Forty appointments, one contract, no spreadsheets",
      p: ["Corporate work brings a lot of people at once. Someone has to track who has booked, who has agreed, who turned up and what to invoice.", "NYMO keeps the contract, the bookings and the invoice together. Your team stops rebuilding the same spreadsheet for every employer."],
      ticks: ["Contract terms and prices for each employer", "Employees book their own time from a link", "Invoices drawn from tests that took place"],
      mock: "corporate",
    },
    features: {
      h2: "For providers who work with employers", items: [
        ["doc", "Contracts", "Agreed tests, prices, sites and dates in one place."],
        ["users", "Group bookings", "Open a block of times and share a private booking link."],
        ["shield", "Consent", "Each employee agrees for themselves, before the test."],
        ["mobile", "On-site days", "Bring the clinic to the workplace with a mobile list."],
        ["card", "Invoicing", "Bill the employer through NYMO Pay for the work done."],
        ["lock", "Private results", "Results go to the employee and your clinicians, not the employer."],
      ],
    },
    second: {
      h2: "The employer pays. The results are still personal.", p: ["Employees will only take part if they trust you with their information. Compare what each person can see for the same appointment."],
      mock: "views",
    },
    related: ["/health-screening-software/", "/mobile-diagnostic-services/", "/pricing/"], faqs: [7, 16, 6, 9],
  },
  {
    slug: "/ai-documentation-reporting/", group: "Workflow", h1: "AI documentation and reporting",
    title: "AI Diagnostic Reporting Software | NYMO Smart AI",
    meta: "AI diagnostic reporting software from NYMO. Smart AI turns dictated findings into a draft report for a qualified clinician to check and sign off.",
    lead: "NYMO Smart AI turns dictated findings into a draft report in your template. Your clinician checks it and signs it off.",
    step: 4,
    main: {
      h2: "Say it once. Check it. Sign it.",
      p: ["Typing up findings keeps skilled people at a keyboard. Copying them into a template takes longer still.", "Dictate your findings as you would to a colleague. NYMO Smart AI places them under the right headings and can prepare the letter to the referrer. You correct the wording and sign it off."],
      callout: "The AI does not read scans or interpret results. Every report needs a qualified clinician’s review.",
      mock: "ai",
    },
    features: {
      h2: "Less typing, the same control", items: [
        ["sparkle", "Dictation to draft", "Spoken findings placed into your own report structure."],
        ["form", "Your templates", "Headings and wording set by your clinical lead."],
        ["mail", "Referrer letters", "A short covering letter, drafted from the signed report."],
        ["pen", "Edit every word", "Change, add or remove anything before you sign."],
        ["shield", "Sign-off on record", "Nothing is shared until a clinician signs, with their name and the time."],
        ["history", "Both versions kept", "The draft and the signed report stay together in the audit trail."],
      ],
    },
    related: ["/results-diagnostic-reporting/", "/ultrasound-clinic-software/", "/security-compliance-integrations/"], faqs: [12, 4, 13, 8],
  },
];

// Sitemap 13: its own layout (app/security-compliance-integrations/page.tsx)
export const SECURITY_PAGE = {
  slug: "/security-compliance-integrations/", h1: "Compliance, security and integrations",
  title: "Security, Compliance and Integrations | NYMO Diagnostics",
  meta: "Security and integrations for diagnostic providers: UK data hosting, role-based access, audit trails, clinical safety and connected systems.",
  lead: "Assurance, data protection, access controls and connected systems for teams that hold personal results.",
};

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Homepage"], ...INNER.map((p): [string, string] => [p.slug, p.h1]),
  [SECURITY_PAGE.slug, SECURITY_PAGE.h1], ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
