import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, FaqBlock, Globe, IntegrationLogos, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, Stepper, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiReport, CheckScreen, CorporateScreen, HeroPins, LateScreen, PlatformHub, Portal, Tracker } from "@/components/site/Mocks";
import { AUDIENCES, FEATURES, HERO_PHOTO, HOME_FAQS, HOME_PHOTO, PORTAL_LIST, SETUP, SITE } from "@/lib/site/content";
import { HeroBackdrop, Photo, hasHeroPhoto, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

// Copy is from the brief, section by section.
export const metadata = pageMeta({
  path: "/",
  title: "Diagnostic Centre Software UK | NYMO Diagnostics",
  description: "Software for UK diagnostic centres, imaging, ultrasound, blood testing and screening providers. Manage referrals, bookings, results, reports and referrers.",
});

const faqIdx = Array.from({ length: HOME_FAQS }, (_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };

export default function Home() {
  const heroPhoto = hasHeroPhoto(HERO_PHOTO);
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero: a real photo in a lit window. Two glass notes on it follow the request chosen in the tracker */}
      <section className={`hero on-dark${heroPhoto ? " has-photo" : ""}`} aria-labelledby="h1">
        <Net density=".3" /><Orbs />
        {heroPhoto ? <HeroBackdrop src={HERO_PHOTO}><HeroPins /></HeroBackdrop> : null}
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="h1" className="rise">Software for independent <em>diagnostic and testing providers</em></h1>
            <p className="lead rise r2">Manage referrals, bookings, samples, scans, results, reports and referrer updates in one connected platform, so no test goes missing between request and result.</p>
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/diagnostic-centre-software/">Explore the Platform</A></div>
            <p className="small rise r4">For diagnostic centres, imaging and ultrasound clinics, blood testing, screening and mobile services.</p>
          </div>
          <div className="hero-visual rise r3">
            {heroPhoto ? null : <Globe scale=".36" cx=".55" cy=".48" showLabels={false} />}
            <Stage rx={1.5} ry={-4} max={2}><Tracker id="hero" /></Stage>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. Connected platform */}
      <section className="sec sec-pale" aria-labelledby="hub-h"><div className="wrap split">
        <div className="reveal"><Stage ry={3} max={2}><PlatformHub /></Stage></div>
        <div className="prose reveal" style={d1}><h2 id="hub-h">Every test has a beginning, a middle and an end. Keep them together.</h2>
          <p className="lead" style={mt18}>A referral arrives by email. The booking is in one diary, the sample goes to a lab and the result comes back as a PDF. Then someone has to match it up, check it, report it and tell the referrer. Each hand-off is a chance for a test to stall.</p>
          <p className="lead">NYMO follows each test from request to result on one record. Your team can see what is waiting, what is late and what is ready to share.</p>
          <A className="link-arrow" href="/diagnostic-centre-software/">See the platform<Icon name="arrow" /></A></div>
      </div></section>

      {/* 4. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead h2="For every type of diagnostic service" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 5. Test workflow */}
      <Stepper start={0} withCta />

      {/* 6. Platform features */}
      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead h2="Built for busy diagnostic teams" id="feat-h" />
        <div className="g3">{FEATURES.map((c, i) => <CardLink key={c.t} c={c} i={i % 3} />)}</div>
      </div></section>

      {/* 7. Specialist capabilities */}
      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Made for the moments where <em>tests go wrong</em></>} id="spec-h" />
        <div className="split"><div className="prose reveal"><h3>Results that cannot slip through</h3><p className="lead">Every request stays open until a result has been received, reviewed and shared. Late and unreviewed results are easy to find, so nothing waits in an inbox unseen.</p><A className="link-arrow" href="/results-diagnostic-reporting/">Explore results and reporting<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><LateScreen /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>The right information before the test</h3><p className="lead">Collect the reason for the test and the referrer&rsquo;s details at the start. For imaging, keep the referral and justification with the patient&rsquo;s record.</p><A className="link-arrow" href="/diagnostic-referral-management/">Explore referral management<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><CheckScreen /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Corporate work without the spreadsheets</h3><p className="lead">Manage employer contracts, group bookings, consent and invoices, while each employee&rsquo;s results stay private to them and your clinicians.</p><A className="link-arrow" href="/corporate-diagnostic-services/">Explore corporate diagnostic services<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><CorporateScreen /></Stage></div></div>
      </div></section>

      {/* 8. Patient and referrer portals */}
      <section className="sec sec-sand" aria-labelledby="po-h"><div className="wrap split portal-split">
        <div className="reveal"><Portal /></div>
        <div className="prose reveal" style={d1}><h2 id="po-h">Keep patients and referrers informed</h2>
          <p className="lead" style={mt18}>Patients want to know when their results are ready. Referrers want the report without chasing. Give each of them a secure place to check.</p>
          <ul className="ticks">{PORTAL_LIST.map((t) => <li key={t}>{t}</li>)}</ul>
          <A className="link-arrow" href="/patient-referrer-portals/">Explore patient and referrer portals<Icon name="arrow" /></A></div>
      </div></section>

      {/* 9. AI documentation and reporting */}
      <section className="sec" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><h2 id="ai-h">From dictation to a structured report</h2>
          <p className="lead" style={mt18}>NYMO Smart AI turns dictated findings into a draft report in your template, and can prepare the letter to the referrer. Your clinician checks the wording and signs it off.</p>
          <p className="callout">The AI does not read scans or interpret results. Every report needs a qualified clinician&rsquo;s review.</p>
          <A className="link-arrow" href="/ai-documentation-reporting/">How NYMO Smart AI works<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><AiReport /></div>
      </div></section>

      {/* 10. Connected NYMO products */}
      <section className="sec sec-pale" aria-labelledby="prod-h"><div className="wrap">
        <SecHead h2="Connect testing with the care that follows" id="prod-h" />
        <ProductsBlock />
      </div></section>

      {/* 11. Integrations */}
      <section className="sec" aria-labelledby="int-h"><div className="wrap">
        <SecHead h2="Works with your labs and everyday tools" id="int-h" center />
        <IntegrationLogos />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">See integrations<Icon name="arrow" /></A></p>
      </div></section>

      {/* 12. Security and governance */}
      <section className="sec sec-pale" aria-labelledby="sg-h"><div className="wrap">
        <SecHead h2="Results are personal. Treat them that way." id="sg-h" />
        <SecurityBlocks />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      {/* 13. Implementation */}
      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        <SecHead h2="Get set up with help from a UK team" id="impl-h" />
        {hasPhoto(HOME_PHOTO) ? <figure className="group-photo reveal"><Photo src={HOME_PHOTO} sizes="(max-width: 1240px) 94vw, 1200px" /><figcaption>We start with how results reach patients today.</figcaption></figure> : null}
        <ol className="setup">{SETUP.map(([t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i })}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>
        <div className="btn-row reveal"><a className="btn btn-outline" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      {/* 14. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
