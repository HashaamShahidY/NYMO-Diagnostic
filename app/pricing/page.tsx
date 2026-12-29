import { Icon } from "@/components/core/Icon";
import { CtaBand, FaqBlock, Page, PageHero, SecHead, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Diagnostic Centre Software Pricing | NYMO Diagnostics",
  description: "Diagnostic centre software pricing for single sites, groups and mobile services. Tell us your tests, sites and team size, and we will send a quote.",
});

// Brief: "Agree pricing for single sites, groups and mobile services", so every plan is by quote.
const PLANS: [name: string, text: string, list: string[]][] = [
  ["Single site", "For one centre or clinic, with one type of test or several.", ["Referrals, bookings and patient records", "Lab requests, results and report templates", "Review, sign-off and secure sharing", "Patient portal and online booking"]],
  ["Group", "For providers with more than one site or a mix of services.", ["Everything in Single site", "Rooms, staff and diaries across sites", "Referrer portal and corporate contracts", "Reports by service and by site"]],
  ["Mobile service", "For teams that test at homes, care homes and workplaces.", ["Routes and visit lists", "Records and consent on the move", "Sample tracking to the lab", "Group bookings and invoices"]],
];
const SETUPS: [string, string][] = [["Single site", "One centre or clinic"], ["Group", "Two or more sites"], ["Mobile service", "Homes, care homes and workplaces"]];
const MODS: [string, string][] = [["Imaging and ultrasound", "Referrals, justification records and report templates"], ["Blood testing", "Lab requests, sample tracking and results import"], ["Health screening", "Packages, questionnaires and follow-up"], ["NYMO Smart AI", "Dictated findings drafted into a report for sign-off"], ["NYMO Pay", "Online payments and corporate invoicing"]];
const FAQ_IDX = [9, 14, 6, 2];

export default function Pricing() {
  return (
    <Page path="/pricing/" schema={[crumbSchema("/pricing/", "Pricing"), faqSchema(FAQ_IDX)]}>
      <PageHero h1="Pricing for single sites, groups and mobile services" lead="The price depends on your services, sites and team size. Build your setup below and we will send a quote.">
        <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/" data-intent="quote">Request a Quote<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>
      </PageHero>

      <section className="sec" aria-labelledby="plans-h"><div className="wrap">
        <SecHead h2="Three ways to start" id="plans-h" lead="Every plan includes UK data hosting, role-based access and a full audit trail." />
        <div className="g3 plan-cards">
          {PLANS.map((x, i) => (
            <article key={x[0]} className="card reveal" style={vars({ "--d": i })}>
              <h3>{x[0]}</h3><p className="plan-price">Priced by quote</p><p>{x[1]}</p>
              <ul>{x[2].map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
              <a className="btn btn-outline" style={{ marginTop: "auto" }} href={`/book-a-demo/?package=${encodeURIComponent(x[0])}`} data-intent="quote">Request a quote<span className="sr"> for {x[0]}</span></a>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="qb-h"><div className="wrap">
        <SecHead h2="Build your setup" id="qb-h" lead="Choose what you need. We will confirm the price in your quote." />
        <form className="qb" data-quote="">
          <div className="qb-card">
            <fieldset><legend className="qb-step"><i>1</i>How do you run your service?</legend>
              <div className="svc-grid">
                {SETUPS.map((s, i) => (
                  <label key={s[0]} className="svc" data-svc-card=""><input type="radio" name="svc" value={s[0]} defaultChecked={i === 0} /><b>{s[0]}</b><small>{s[1]}</small></label>
                ))}
              </div></fieldset>
            <fieldset><legend className="qb-step"><i>2</i>How many people will use NYMO?</legend>
              <div className="range"><label className="sr" htmlFor="qsize">Number of people</label><input id="qsize" type="range" min={1} max={30} defaultValue={1} data-q-size="" /><output htmlFor="qsize" data-q-size-out="">1 person</output></div></fieldset>
            <fieldset style={{ marginBottom: 0 }}><legend className="qb-step"><i>3</i>Which tests and products do you need?</legend>
              <div className="mods">
                {MODS.map((m) => <label key={m[0]} className="mod"><input type="checkbox" name="mod" value={m[0]} /><span><b>{m[0]}</b><small>{m[1]}</small></span></label>)}
              </div></fieldset>
          </div>
          <aside className="qb-sum on-dark" aria-labelledby="sum-h"><h2 id="sum-h">Your setup</h2><div data-q-summary="" aria-live="polite"></div>
            <a className="btn btn-primary" href="/book-a-demo/" data-intent="quote" data-q-link="">Request a quote for this setup<Icon name="arrow" /></a>
            <p className="fine">Your price is confirmed in your quote.</p></aside>
        </form>
      </div></section>

      <FaqBlock idx={FAQ_IDX} h2="Pricing questions" />
      <CtaBand />
    </Page>
  );
}
